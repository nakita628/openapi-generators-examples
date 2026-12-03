import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useVisualCrossingWebServicesRestServicesTimelineLocation<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVisualCrossingWebServicesRestServicesTimelineLocation<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVisualCrossingWebServicesRestServicesTimelineLocationStartdate<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVisualCrossingWebServicesRestServicesTimelineLocationStartdate<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddate<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVisualCrossingWebServicesRestServicesWeatherdataForecast<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVisualCrossingWebServicesRestServicesWeatherdataForecast<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useVisualCrossingWebServicesRestServicesWeatherdataHistory<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVisualCrossingWebServicesRestServicesWeatherdataHistory<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
