import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getVisualCrossingWebServicesKey() {
  return ['VisualCrossingWebServices'] as const
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey(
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

export function getVisualCrossingWebServicesRestServicesTimelineLocationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  options: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey>
  >({
    queryKey: getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.VisualCrossingWebServices.rest.services
        .timeline(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVisualCrossingWebServicesRestServicesTimelineLocation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey(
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

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey>
  >({
    queryKey: getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.VisualCrossingWebServices.rest.services
        .timeline(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVisualCrossingWebServicesRestServicesTimelineLocationStartdate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: () => Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<
            typeof getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey(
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

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey
    >
  >({
    queryKey: getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.VisualCrossingWebServices.rest.services
        .timeline(params)(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0],
  params2: () => Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
  >[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey(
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

export function getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey>
  >({
    queryKey: getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createVisualCrossingWebServicesRestServicesWeatherdataForecast<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get>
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
              ReturnType<
                typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey(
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

export function getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey>
  >({
    queryKey: getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } =
        await client.VisualCrossingWebServices.rest.services.weatherdata.history.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createVisualCrossingWebServicesRestServicesWeatherdataHistory<
  TData = Extract<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get>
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
              ReturnType<
                typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
