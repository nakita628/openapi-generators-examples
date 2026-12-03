import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CountriesQueryKey(options: Parameters<typeof client.v1.countries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/countries', keyArgs] as const
}

export function getV1CountriesQueryOptions(options: Parameters<typeof client.v1.countries.get>[0]) {
  return {
    queryKey: getV1CountriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.countries.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.countries.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getV1CountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1CountriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.countries.get({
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

export function getV1CountriesCountryKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.countries>[0]>,
  options: Parameters<ReturnType<typeof client.v1.countries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/countries/{countryKey}', toValue(params), keyArgs] as const
}

export function getV1CountriesCountryKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.countries>[0]>,
  options: Parameters<ReturnType<typeof client.v1.countries>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1CountriesCountryKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .countries(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1CountriesCountryKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.countries>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.countries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1CountriesCountryKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1CountriesCountryKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .countries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
