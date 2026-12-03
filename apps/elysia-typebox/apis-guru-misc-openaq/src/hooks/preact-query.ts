import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFaviconIcoKey() {
  return ['favicon.ico'] as const
}

export function getPingKey() {
  return ['ping'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getFaviconIcoQueryKey() {
  return ['favicon.ico', '/favicon.ico'] as const
}

export function getFaviconIcoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['favicon.ico']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFaviconIcoQueryKey>
  >({
    queryKey: getFaviconIcoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['favicon.ico'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFaviconIco<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFaviconIcoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['favicon.ico']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFaviconIcoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFaviconIco<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['favicon.ico']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFaviconIcoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['favicon.ico']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFaviconIcoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPingQueryKey() {
  return ['ping', '/ping'] as const
}

export function getPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPingQueryKey>
  >({
    queryKey: getPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePing<
  TData = Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CitiesQueryKey(options?: Parameters<typeof client.v1.cities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cities', keyArgs] as const
}

export function getV1CitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cities.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.cities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CitiesQueryKey>
  >({
    queryKey: getV1CitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.cities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Cities<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Cities<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.cities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CountriesQueryKey(options?: Parameters<typeof client.v1.countries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/countries', keyArgs] as const
}

export function getV1CountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CountriesQueryKey>
  >({
    queryKey: getV1CountriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1CountriesCountryIdQueryKey(
  params: Parameters<typeof client.v1.countries>[0],
  options?: Parameters<ReturnType<typeof client.v1.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/countries/{country_id}', params, keyArgs] as const
}

export function getV1CountriesCountryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.countries>[0],
  options?: Parameters<ReturnType<typeof client.v1.countries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CountriesCountryIdQueryKey>
  >({
    queryKey: getV1CountriesCountryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .countries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CountriesCountryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.countries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CountriesCountryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CountriesCountryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CountriesCountryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.countries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CountriesCountryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CountriesCountryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LatestQueryKey(options?: Parameters<typeof client.v1.latest.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/latest', keyArgs] as const
}

export function getV1LatestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LatestQueryKey>
  >({
    queryKey: getV1LatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Latest<
  TData = Extract<Awaited<ReturnType<typeof client.v1.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Latest<
  TData = Extract<Awaited<ReturnType<typeof client.v1.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LatestLocationIdQueryKey(
  params: Parameters<typeof client.v1.latest>[0],
  options?: Parameters<ReturnType<typeof client.v1.latest>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/latest/{location_id}', params, keyArgs] as const
}

export function getV1LatestLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.latest>[0],
  options?: Parameters<ReturnType<typeof client.v1.latest>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LatestLocationIdQueryKey>
  >({
    queryKey: getV1LatestLocationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .latest(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LatestLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.latest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LatestLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.latest>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LatestLocationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LatestLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.latest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.latest>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LatestLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.latest>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LatestLocationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LocationsQueryKey(options?: Parameters<typeof client.v1.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locations', keyArgs] as const
}

export function getV1LocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationsQueryKey>
  >({
    queryKey: getV1LocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LocationsLocationIdQueryKey(
  params: Parameters<typeof client.v1.locations>[0],
  options?: Parameters<ReturnType<typeof client.v1.locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/locations/{location_id}', params, keyArgs] as const
}

export function getV1LocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.locations>[0],
  options?: Parameters<ReturnType<typeof client.v1.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationsLocationIdQueryKey>
  >({
    queryKey: getV1LocationsLocationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1MeasurementsQueryKey(
  options?: Parameters<typeof client.v1.measurements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/measurements', keyArgs] as const
}

export function getV1MeasurementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.measurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.measurements.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.measurements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.measurements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeasurementsQueryKey>
  >({
    queryKey: getV1MeasurementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.measurements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Measurements<
  TData = Extract<Awaited<ReturnType<typeof client.v1.measurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.measurements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.measurements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeasurementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MeasurementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Measurements<
  TData = Extract<Awaited<ReturnType<typeof client.v1.measurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.measurements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.measurements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeasurementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MeasurementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ParametersQueryKey(options?: Parameters<typeof client.v1.parameters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/parameters', keyArgs] as const
}

export function getV1ParametersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.parameters.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.parameters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.parameters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParametersQueryKey>
  >({
    queryKey: getV1ParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Parameters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.parameters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Parameters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.parameters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1SourcesQueryKey(options?: Parameters<typeof client.v1.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sources', keyArgs] as const
}

export function getV1SourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SourcesQueryKey>
  >({
    queryKey: getV1SourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Sources<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1SourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Sources<
  TData = Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1SourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AveragesQueryKey(options: Parameters<typeof client.v2.averages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/averages', keyArgs] as const
}

export function getV2AveragesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.averages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.averages.get>>['error'], null>,
>(options: Parameters<typeof client.v2.averages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.averages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AveragesQueryKey>
  >({
    queryKey: getV2AveragesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.averages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Averages<
  TData = Extract<Awaited<ReturnType<typeof client.v2.averages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.averages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.averages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AveragesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.averages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2AveragesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Averages<
  TData = Extract<Awaited<ReturnType<typeof client.v2.averages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.averages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.averages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AveragesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.averages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2AveragesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CitiesQueryKey(options?: Parameters<typeof client.v2.cities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cities', keyArgs] as const
}

export function getV2CitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cities.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.cities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CitiesQueryKey>
  >({
    queryKey: getV2CitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.cities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Cities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.cities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Cities<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.cities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CountriesQueryKey(options?: Parameters<typeof client.v2.countries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/countries', keyArgs] as const
}

export function getV2CountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.countries.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.countries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.countries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CountriesQueryKey>
  >({
    queryKey: getV2CountriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v2.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v2.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.countries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CountriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CountriesCountryIdQueryKey(
  params: Parameters<typeof client.v2.countries>[0],
  options?: Parameters<ReturnType<typeof client.v2.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/countries/{country_id}', params, keyArgs] as const
}

export function getV2CountriesCountryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.countries>[0],
  options?: Parameters<ReturnType<typeof client.v2.countries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CountriesCountryIdQueryKey>
  >({
    queryKey: getV2CountriesCountryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .countries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CountriesCountryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.countries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CountriesCountryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CountriesCountryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CountriesCountryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.countries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.countries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CountriesCountryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CountriesCountryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LatestQueryKey(options?: Parameters<typeof client.v2.latest.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/latest', keyArgs] as const
}

export function getV2LatestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.latest.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.latest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.latest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LatestQueryKey>
  >({
    queryKey: getV2LatestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Latest<
  TData = Extract<Awaited<ReturnType<typeof client.v2.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Latest<
  TData = Extract<Awaited<ReturnType<typeof client.v2.latest.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.latest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LatestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LatestLocationIdQueryKey(
  params: Parameters<typeof client.v2.latest>[0],
  options?: Parameters<ReturnType<typeof client.v2.latest>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/latest/{location_id}', params, keyArgs] as const
}

export function getV2LatestLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.latest>[0],
  options?: Parameters<ReturnType<typeof client.v2.latest>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LatestLocationIdQueryKey>
  >({
    queryKey: getV2LatestLocationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .latest(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LatestLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.latest>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LatestLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.latest>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LatestLocationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LatestLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.latest>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.latest>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LatestLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.latest>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LatestLocationIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LocationsQueryKey(options?: Parameters<typeof client.v2.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations', keyArgs] as const
}

export function getV2LocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsQueryKey>
  >({
    queryKey: getV2LocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LocationsTilesMobileGeneralizedTilesJsonQueryKey() {
  return ['v2', '/v2/locations/tiles/mobile-generalized/tiles.json'] as const
}

export function getV2LocationsTilesMobileGeneralizedTilesJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsTilesMobileGeneralizedTilesJsonQueryKey>
  >({
    queryKey: getV2LocationsTilesMobileGeneralizedTilesJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.tiles['mobile-generalized'][
        'tiles.json'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsTilesMobileGeneralizedTilesJson<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesMobileGeneralizedTilesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsTilesMobileGeneralizedTilesJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsTilesMobileGeneralizedTilesJson<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesMobileGeneralizedTilesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2.locations.tiles)['mobile-generalized']['tiles.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsTilesMobileGeneralizedTilesJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LocationsTilesMobileTilesJsonQueryKey() {
  return ['v2', '/v2/locations/tiles/mobile/tiles.json'] as const
}

export function getV2LocationsTilesMobileTilesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsTilesMobileTilesJsonQueryKey>
  >({
    queryKey: getV2LocationsTilesMobileTilesJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.tiles.mobile['tiles.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsTilesMobileTilesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesMobileTilesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsTilesMobileTilesJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsTilesMobileTilesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesMobileTilesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.locations.tiles.mobile)['tiles.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsTilesMobileTilesJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LocationsTilesTilesJsonQueryKey() {
  return ['v2', '/v2/locations/tiles/tiles.json'] as const
}

export function getV2LocationsTilesTilesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.locations.tiles)['tiles.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsTilesTilesJsonQueryKey>
  >({
    queryKey: getV2LocationsTilesTilesJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.tiles['tiles.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsTilesTilesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesTilesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.locations.tiles)['tiles.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LocationsTilesTilesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LocationsTilesTilesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.locations.tiles)['tiles.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesTilesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.locations.tiles)['tiles.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LocationsTilesTilesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LocationsTilesViewerQueryKey() {
  return ['v2', '/v2/locations/tiles/viewer'] as const
}

export function getV2LocationsTilesViewerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.locations.tiles.viewer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsTilesViewerQueryKey>
  >({
    queryKey: getV2LocationsTilesViewerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.tiles.viewer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsTilesViewer<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesViewerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.tiles.viewer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LocationsTilesViewerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LocationsTilesViewer<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.locations.tiles.viewer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsTilesViewerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.tiles.viewer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LocationsTilesViewerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LocationsLocationIdQueryKey(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}', params, keyArgs] as const
}

export function getV2LocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsLocationIdQueryKey>
  >({
    queryKey: getV2LocationsLocationIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ManufacturersQueryKey() {
  return ['v2', '/v2/manufacturers'] as const
}

export function getV2ManufacturersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.manufacturers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.manufacturers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.manufacturers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.manufacturers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ManufacturersQueryKey>
  >({
    queryKey: getV2ManufacturersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.manufacturers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Manufacturers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.manufacturers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.manufacturers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.manufacturers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ManufacturersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.manufacturers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ManufacturersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Manufacturers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.manufacturers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.manufacturers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.manufacturers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ManufacturersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.manufacturers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ManufacturersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2MeasurementsQueryKey(
  options?: Parameters<typeof client.v2.measurements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/measurements', keyArgs] as const
}

export function getV2MeasurementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.measurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.measurements.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.measurements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.measurements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MeasurementsQueryKey>
  >({
    queryKey: getV2MeasurementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.measurements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Measurements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.measurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.measurements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.measurements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MeasurementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MeasurementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Measurements<
  TData = Extract<Awaited<ReturnType<typeof client.v2.measurements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.measurements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.measurements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MeasurementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.measurements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MeasurementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ModelsQueryKey() {
  return ['v2', '/v2/models'] as const
}

export function getV2ModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.models.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ModelsQueryKey>
  >({
    queryKey: getV2ModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Models<
  TData = Extract<Awaited<ReturnType<typeof client.v2.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Models<
  TData = Extract<Awaited<ReturnType<typeof client.v2.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ParametersQueryKey(options?: Parameters<typeof client.v2.parameters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/parameters', keyArgs] as const
}

export function getV2ParametersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.parameters.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.parameters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.parameters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParametersQueryKey>
  >({
    queryKey: getV2ParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Parameters<
  TData = Extract<Awaited<ReturnType<typeof client.v2.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.parameters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Parameters<
  TData = Extract<Awaited<ReturnType<typeof client.v2.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.parameters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ProjectsQueryKey(options?: Parameters<typeof client.v2.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/projects', keyArgs] as const
}

export function getV2ProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsQueryKey>
  >({
    queryKey: getV2ProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v2.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v2.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ProjectsProjectIdQueryKey(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/projects/{project_id}', params, keyArgs] as const
}

export function getV2ProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ProjectsProjectIdQueryKey>
  >({
    queryKey: getV2ProjectsProjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SourcesQueryKey(options?: Parameters<typeof client.v2.sources.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sources', keyArgs] as const
}

export function getV2SourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sources.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.sources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SourcesQueryKey>
  >({
    queryKey: getV2SourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Sources<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Sources<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SourcesReadmeSlugQueryKey(
  params: Parameters<typeof client.v2.sources.readme>[0],
) {
  return ['v2', '/v2/sources/readme/{slug}', params] as const
}

export function getV2SourcesReadmeSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sources.readme>[0],
  options?: Parameters<ReturnType<typeof client.v2.sources.readme>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SourcesReadmeSlugQueryKey>
  >({
    queryKey: getV2SourcesReadmeSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sources
        .readme(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SourcesReadmeSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sources.readme>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourcesReadmeSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sources.readme>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SourcesReadmeSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SourcesReadmeSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sources.readme>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sources.readme>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SourcesReadmeSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sources.readme>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SourcesReadmeSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SummaryQueryKey() {
  return ['v2', '/v2/summary'] as const
}

export function getV2SummaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SummaryQueryKey>
  >({
    queryKey: getV2SummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Summary<
  TData = Extract<Awaited<ReturnType<typeof client.v2.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Summary<
  TData = Extract<Awaited<ReturnType<typeof client.v2.summary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.summary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SummaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
