import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getVisualCrossingWebServicesKey() {
  return ['VisualCrossingWebServices'] as const
}

export function getGetVisualCrossingWebServicesRestServicesTimelineLocationKey(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  options: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/timeline/{location}',
    params,
    keyArgs,
  ] as const
}

export function useGetVisualCrossingWebServicesRestServicesTimelineLocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesTimelineLocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVisualCrossingWebServicesRestServicesTimelineLocation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesTimelineLocationKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateKey(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/timeline/{location}/{startdate}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetVisualCrossingWebServicesRestServicesTimelineLocationStartdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVisualCrossingWebServicesRestServicesTimelineLocationStartdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateKey(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/timeline/{location}/{startdate}/{enddate}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVisualCrossingWebServicesRestServicesWeatherdataForecastKey(
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/weatherdata/forecast',
    keyArgs,
  ] as const
}

export function useGetVisualCrossingWebServicesRestServicesWeatherdataForecast<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesWeatherdataForecastKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVisualCrossingWebServicesRestServicesWeatherdataForecast<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesWeatherdataForecastKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVisualCrossingWebServicesRestServicesWeatherdataHistoryKey(
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/weatherdata/history',
    keyArgs,
  ] as const
}

export function useGetVisualCrossingWebServicesRestServicesWeatherdataHistory<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesWeatherdataHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.VisualCrossingWebServices.rest.services.weatherdata.history.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVisualCrossingWebServicesRestServicesWeatherdataHistory<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVisualCrossingWebServicesRestServicesWeatherdataHistoryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.VisualCrossingWebServices.rest.services.weatherdata.history.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
