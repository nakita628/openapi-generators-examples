import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getV10Key() {
  return ['v1.0'] as const
}

export function getGetV10CompareStationStationNameIndexKey(
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
) {
  return ['v1.0', '/v1.0/compareStation/{stationName}/', params] as const
}

export function useGetV10CompareStationStationNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10CompareStationStationNameIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].compareStation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10CompareStationStationNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['compareStation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10CompareStationStationNameIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['compareStation']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].compareStation(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetAemetStationStationNamePeriodIndexKey(
  params: Parameters<(typeof client)['v1.0']['getAemetStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getAemetStation']>>[0],
) {
  return ['v1.0', '/v1.0/getAemetStation/{stationName}/{period}/', params, params2] as const
}

export function useGetV10GetAemetStationStationNamePeriodIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetAemetStationStationNamePeriodIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getAemetStation(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetAemetStationStationNamePeriodIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetAemetStationStationNamePeriodIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['v1.0']['getAemetStation']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getAemetStation(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetEasyWindEasywindIdIndexKey(
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1.0', '/v1.0/getEasyWind/{easywindId}/', params, keyArgs] as const
}

export function useGetV10GetEasyWindEasywindIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetEasyWindEasywindIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getEasyWind(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetEasyWindEasywindIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEasyWind']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetEasyWindEasywindIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEasyWind']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getEasyWind(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetEventStationsEventIdIndexKey(
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
) {
  return ['v1.0', '/v1.0/getEventStations/{eventId}/', params] as const
}

export function useGetV10GetEventStationsEventIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetEventStationsEventIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getEventStations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetEventStationsEventIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getEventStations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetEventStationsEventIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getEventStations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getEventStations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetForecastPointsYatchclubidLanguageLanguageKey(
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

export function useGetV10GetForecastPointsYatchclubidLanguageLanguage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetForecastPointsYatchclubidLanguageLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getForecastPoints(params)
          .language(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetForecastPointsYatchclubidLanguageLanguage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetForecastPointsYatchclubidLanguageLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastPoints']>['language']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getForecastPoints(params)
          .language(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetForecastTimeSeriesLatitudeLongitudeIndexKey(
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

export function useGetV10GetForecastTimeSeriesLatitudeLongitudeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetForecastTimeSeriesLatitudeLongitudeIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getForecastTimeSeries(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetForecastTimeSeriesLatitudeLongitudeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetForecastTimeSeriesLatitudeLongitudeIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeries']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getForecastTimeSeries(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexKey(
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

export function useGetV10GetForecastTimeSeriesWrfLatitudeLongitudeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getForecastTimeSeriesWrf(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetForecastTimeSeriesWrfLatitudeLongitudeIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getForecastTimeSeriesWrf']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getForecastTimeSeriesWrf(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetSocibWeatherStationStationNamePeriodIndexKey(
  params: Parameters<(typeof client)['v1.0']['getSocibWeatherStation']>[0],
  params2: Parameters<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>[0],
) {
  return ['v1.0', '/v1.0/getSocibWeatherStation/{stationName}/{period}/', params, params2] as const
}

export function useGetV10GetSocibWeatherStationStationNamePeriodIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetSocibWeatherStationStationNamePeriodIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getSocibWeatherStation(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetSocibWeatherStationStationNamePeriodIndex<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetSocibWeatherStationStationNamePeriodIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['v1.0']['getSocibWeatherStation']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0']
          .getSocibWeatherStation(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetWeatherDisplayStationNameIndexKey(
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1.0', '/v1.0/getWeatherDisplay/{stationName}/', params, keyArgs] as const
}

export function useGetV10GetWeatherDisplayStationNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetWeatherDisplayStationNameIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getWeatherDisplay(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetWeatherDisplayStationNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['v1.0']['getWeatherDisplay']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV10GetWeatherDisplayStationNameIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['v1.0']['getWeatherDisplay']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getWeatherDisplay(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV10GetWebCamsIndexKey() {
  return ['v1.0', '/v1.0/getWebCams/'] as const
}

export function useGetV10GetWebCamsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV10GetWebCamsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getWebCams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV10GetWebCamsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['v1.0']['getWebCams']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV10GetWebCamsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['v1.0']['getWebCams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['v1.0'].getWebCams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
