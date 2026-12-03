import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getForecastSettingsKey() {
  return ['forecast-settings'] as const
}

export function getForecastSettings202609ForecastTypesQueryKey() {
  return ['forecast-settings', '/forecast-settings/2026-09/forecast-types'] as const
}

export function getForecastSettings202609ForecastTypesQueryOptions(
  options?: Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>[0],
) {
  return {
    queryKey: getForecastSettings202609ForecastTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['forecast-settings']['2026-09']['forecast-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getForecastSettings202609ForecastTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getForecastSettings202609ForecastTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['forecast-settings']['2026-09']['forecast-types'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getForecastSettings202609ForecastTypesForecastTypeIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0]
  >,
) {
  return [
    'forecast-settings',
    '/forecast-settings/2026-09/forecast-types/{forecastTypeId}',
    toValue(params),
  ] as const
}

export function getForecastSettings202609ForecastTypesForecastTypeIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getForecastSettings202609ForecastTypesForecastTypeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['forecast-settings']['2026-09']
        ['forecast-types'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['forecast-settings']['2026-09']['forecast-types']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['forecast-settings']['2026-09']['forecast-types']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getForecastSettings202609ForecastTypesForecastTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getForecastSettings202609ForecastTypesForecastTypeIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['forecast-settings']['2026-09']
          ['forecast-types'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
