import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CountriesQueryKey(options: Parameters<typeof client.v1.countries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/countries', keyArgs] as const
}

export function getV1CountriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(options: Parameters<typeof client.v1.countries.get>[0]) {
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
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1CountriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1CountriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1CountriesCountryKeyQueryKey(
  params: Parameters<typeof client.v1.countries>[0],
  options: Parameters<ReturnType<typeof client.v1.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/countries/{countryKey}', params, keyArgs] as const
}

export function getV1CountriesCountryKeyQueryOptions<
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
  options: Parameters<ReturnType<typeof client.v1.countries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CountriesCountryKeyQueryKey>
  >({
    queryKey: getV1CountriesCountryKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .countries(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1CountriesCountryKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.countries>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CountriesCountryKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.countries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1CountriesCountryKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
