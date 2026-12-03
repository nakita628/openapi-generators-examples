import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV10Key() {
  return ['v1.0'] as const
}

export function getV10CompareStationStationNameIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['compareStation']>[0]>,
) {
  return ['v1.0', '/v1.0/compareStation/{stationName}/', toValue(params)] as const
}

export function getV10CompareStationStationNameIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['compareStation']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV10CompareStationStationNameIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .compareStation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10CompareStationStationNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['compareStation']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV10CompareStationStationNameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV10CompareStationStationNameIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .compareStation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetAemetStationStationNamePeriodIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getAemetStation']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0]>,
) {
  return [
    'v1.0',
    '/v1.0/getAemetStation/{stationName}/{period}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV10GetAemetStationStationNamePeriodIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getAemetStation']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV10GetAemetStationStationNamePeriodIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getAemetStation(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetAemetStationStationNamePeriodIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getAemetStation']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetAemetStationStationNamePeriodIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV10GetAemetStationStationNamePeriodIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getAemetStation(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetEasyWindEasywindIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getEasyWind']>[0]>,
  options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1.0', '/v1.0/getEasyWind/{easywindId}/', toValue(params), keyArgs] as const
}

export function getV10GetEasyWindEasywindIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getEasyWind']>[0]>,
  options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV10GetEasyWindEasywindIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getEasyWind(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetEasyWindEasywindIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getEasyWind']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetEasyWindEasywindIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV10GetEasyWindEasywindIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getEasyWind(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetEventStationsEventIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getEventStations']>[0]>,
) {
  return ['v1.0', '/v1.0/getEventStations/{eventId}/', toValue(params)] as const
}

export function getV10GetEventStationsEventIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getEventStations']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV10GetEventStationsEventIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getEventStations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetEventStationsEventIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getEventStations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetEventStationsEventIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV10GetEventStationsEventIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getEventStations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastPoints']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0]
  >,
) {
  return [
    'v1.0',
    '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV10GetForecastPointsYatchclubidLanguageLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastPoints']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getForecastPoints(toValue(params))
        .language(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetForecastPointsYatchclubidLanguageLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastPoints']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getForecastPoints(toValue(params))
          .language(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1.0',
    '/v1.0/getForecastTimeSeries/{latitude}/{longitude}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getForecastTimeSeries(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetForecastTimeSeriesLatitudeLongitudeIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getForecastTimeSeries(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1.0',
    '/v1.0/getForecastTimeSeriesWrf/{latitude}/{longitude}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getForecastTimeSeriesWrf(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetForecastTimeSeriesWrfLatitudeLongitudeIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getForecastTimeSeriesWrf(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0]
  >,
) {
  return [
    'v1.0',
    '/v1.0/getSocibWeatherStation/{stationName}/{period}/',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV10GetSocibWeatherStationStationNamePeriodIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getSocibWeatherStation(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetSocibWeatherStationStationNamePeriodIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getSocibWeatherStation(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetWeatherDisplayStationNameIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0]>,
  options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1.0', '/v1.0/getWeatherDisplay/{stationName}/', toValue(params), keyArgs] as const
}

export function getV10GetWeatherDisplayStationNameIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0]>,
  options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV10GetWeatherDisplayStationNameIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0']
        .getWeatherDisplay(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetWeatherDisplayStationNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetWeatherDisplayStationNameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV10GetWeatherDisplayStationNameIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0']
          .getWeatherDisplay(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV10GetWebCamsIndexQueryKey() {
  return ['v1.0', '/v1.0/getWebCams/'] as const
}

export function getV10GetWebCamsIndexQueryOptions(
  options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0],
) {
  return {
    queryKey: getV10GetWebCamsIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['v1.0'].getWebCams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV10GetWebCamsIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV10GetWebCamsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV10GetWebCamsIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['v1.0'].getWebCams.get({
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
