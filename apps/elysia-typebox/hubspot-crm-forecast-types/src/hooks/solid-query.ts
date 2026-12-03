import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createForecastSettings202609ForecastTypes<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getForecastSettings202609ForecastTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['forecast-settings']['2026-09']['forecast-types']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getForecastSettings202609ForecastTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createForecastSettings202609ForecastTypesForecastTypeId<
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
  params: () => Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getForecastSettings202609ForecastTypesForecastTypeIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
