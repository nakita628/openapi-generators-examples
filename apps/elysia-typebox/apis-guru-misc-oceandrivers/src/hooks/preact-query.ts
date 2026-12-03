import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV10Key() {
  return ['v1.0'] as const
}

export function getV10CompareStationStationNameIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
) {
  return ['v1.0', '/v1.0/compareStation/{stationName}/', params] as const
}

export function getV10CompareStationStationNameIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
  options?: Parameters<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10CompareStationStationNameIndexQueryKey>
  >({
    queryKey: getV10CompareStationStationNameIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .compareStation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10CompareStationStationNameIndexQueryKey>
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
      ...getV10CompareStationStationNameIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10CompareStationStationNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10CompareStationStationNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV10CompareStationStationNameIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetAemetStationStationNamePeriodIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getAemetStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0],
) {
  return ['v1.0', '/v1.0/getAemetStation/{stationName}/{period}/', params, params2] as const
}

export function getV10GetAemetStationStationNamePeriodIndexQueryOptions<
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
  params: Parameters<(typeof client)['v1.0']['getAemetStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetAemetStationStationNamePeriodIndexQueryKey>
  >({
    queryKey: getV10GetAemetStationStationNamePeriodIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getAemetStation(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getAemetStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetAemetStationStationNamePeriodIndexQueryKey>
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
      ...getV10GetAemetStationStationNamePeriodIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetAemetStationStationNamePeriodIndex<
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
  params: Parameters<(typeof client)['v1.0']['getAemetStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetAemetStationStationNamePeriodIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV10GetAemetStationStationNamePeriodIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetEasyWindEasywindIdIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1.0', '/v1.0/getEasyWind/{easywindId}/', params, keyArgs] as const
}

export function getV10GetEasyWindEasywindIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetEasyWindEasywindIdIndexQueryKey>
  >({
    queryKey: getV10GetEasyWindEasywindIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getEasyWind(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetEasyWindEasywindIdIndexQueryKey>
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
      ...getV10GetEasyWindEasywindIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetEasyWindEasywindIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetEasyWindEasywindIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV10GetEasyWindEasywindIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetEventStationsEventIdIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
) {
  return ['v1.0', '/v1.0/getEventStations/{eventId}/', params] as const
}

export function getV10GetEventStationsEventIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
  options?: Parameters<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetEventStationsEventIdIndexQueryKey>
  >({
    queryKey: getV10GetEventStationsEventIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getEventStations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetEventStationsEventIdIndexQueryKey>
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
      ...getV10GetEventStationsEventIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetEventStationsEventIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetEventStationsEventIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV10GetEventStationsEventIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey(
  params: Parameters<(typeof client)['v1.0']['getForecastPoints']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0],
) {
  return [
    'v1.0',
    '/v1.0/getForecastPoints/{yatchclubid}/language/{language}',
    params,
    params2,
  ] as const
}

export function getV10GetForecastPointsYatchclubidLanguageLanguageQueryOptions<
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
  params: Parameters<(typeof client)['v1.0']['getForecastPoints']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey>
  >({
    queryKey: getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getForecastPoints(params)
        .language(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getForecastPoints']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey>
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
      ...getV10GetForecastPointsYatchclubidLanguageLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetForecastPointsYatchclubidLanguageLanguage<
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
  params: Parameters<(typeof client)['v1.0']['getForecastPoints']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV10GetForecastPointsYatchclubidLanguageLanguageQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV10GetForecastPointsYatchclubidLanguageLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1.0',
    '/v1.0/getForecastTimeSeries/{latitude}/{longitude}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryOptions<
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
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey>
  >({
    queryKey: getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getForecastTimeSeries(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey>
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
      ...getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetForecastTimeSeriesLatitudeLongitudeIndex<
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
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeries']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV10GetForecastTimeSeriesLatitudeLongitudeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1.0',
    '/v1.0/getForecastTimeSeriesWrf/{latitude}/{longitude}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryOptions<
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
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey>
  >({
    queryKey: getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getForecastTimeSeriesWrf(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0],
  options: {
    query?: Omit<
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
        ReturnType<typeof getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey>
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
      ...getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetForecastTimeSeriesWrfLatitudeLongitudeIndex<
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
  params: Parameters<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0],
) {
  return ['v1.0', '/v1.0/getSocibWeatherStation/{stationName}/{period}/', params, params2] as const
}

export function getV10GetSocibWeatherStationStationNamePeriodIndexQueryOptions<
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
  params: Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey>
  >({
    queryKey: getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getSocibWeatherStation(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey>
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
      ...getV10GetSocibWeatherStationStationNamePeriodIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetSocibWeatherStationStationNamePeriodIndex<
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
  params: Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV10GetSocibWeatherStationStationNamePeriodIndexQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV10GetSocibWeatherStationStationNamePeriodIndexQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetWeatherDisplayStationNameIndexQueryKey(
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1.0', '/v1.0/getWeatherDisplay/{stationName}/', params, keyArgs] as const
}

export function getV10GetWeatherDisplayStationNameIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetWeatherDisplayStationNameIndexQueryKey>
  >({
    queryKey: getV10GetWeatherDisplayStationNameIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0']
        .getWeatherDisplay(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetWeatherDisplayStationNameIndexQueryKey>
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
      ...getV10GetWeatherDisplayStationNameIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV10GetWeatherDisplayStationNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetWeatherDisplayStationNameIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV10GetWeatherDisplayStationNameIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV10GetWebCamsIndexQueryKey() {
  return ['v1.0', '/v1.0/getWebCams/'] as const
}

export function getV10GetWebCamsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV10GetWebCamsIndexQueryKey>
  >({
    queryKey: getV10GetWebCamsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v1.0'].getWebCams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetWebCamsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV10GetWebCamsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV10GetWebCamsIndex<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV10GetWebCamsIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV10GetWebCamsIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
