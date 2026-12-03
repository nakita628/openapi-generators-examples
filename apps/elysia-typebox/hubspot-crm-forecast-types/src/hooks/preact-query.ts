import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getForecastSettingsKey() {
  return ['forecast-settings'] as const
}

export function getForecastSettings202609ForecastTypesQueryKey() {
  return ['forecast-settings', '/forecast-settings/2026-09/forecast-types'] as const
}

export function getForecastSettings202609ForecastTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForecastSettings202609ForecastTypesQueryKey>
  >({
    queryKey: getForecastSettings202609ForecastTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['forecast-settings']['2026-09']['forecast-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForecastSettings202609ForecastTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastSettings202609ForecastTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['forecast-settings']['2026-09']['forecast-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForecastSettings202609ForecastTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForecastSettings202609ForecastTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastSettings202609ForecastTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['forecast-settings']['2026-09']['forecast-types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForecastSettings202609ForecastTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getForecastSettings202609ForecastTypesForecastTypeIdQueryKey(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
) {
  return [
    'forecast-settings',
    '/forecast-settings/2026-09/forecast-types/{forecastTypeId}',
    params,
  ] as const
}

export function getForecastSettings202609ForecastTypesForecastTypeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getForecastSettings202609ForecastTypesForecastTypeIdQueryKey>
  >({
    queryKey: getForecastSettings202609ForecastTypesForecastTypeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['forecast-settings']['2026-09']
        ['forecast-types'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useForecastSettings202609ForecastTypesForecastTypeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastSettings202609ForecastTypesForecastTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getForecastSettings202609ForecastTypesForecastTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseForecastSettings202609ForecastTypesForecastTypeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getForecastSettings202609ForecastTypesForecastTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getForecastSettings202609ForecastTypesForecastTypeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
