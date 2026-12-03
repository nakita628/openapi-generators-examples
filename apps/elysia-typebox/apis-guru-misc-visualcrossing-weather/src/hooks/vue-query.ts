import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getVisualCrossingWebServicesKey() {
  return ['VisualCrossingWebServices'] as const
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/timeline/{location}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  options: Parameters<
    ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.VisualCrossingWebServices.rest.services
        .timeline(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVisualCrossingWebServicesRestServicesTimelineLocationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'VisualCrossingWebServices',
    '/VisualCrossingWebServices/rest/services/timeline/{location}/{startdate}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.VisualCrossingWebServices.rest.services
        .timeline(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVisualCrossingWebServicesRestServicesTimelineLocationStartdateQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey(
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.VisualCrossingWebServices.rest.services
        .timeline(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<typeof client.VisualCrossingWebServices.rest.services.timeline>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.VisualCrossingWebServices.rest.services.timeline>>
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.VisualCrossingWebServices.rest.services
          .timeline(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryOptions(
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
  >[0],
) {
  return {
    queryKey: getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVisualCrossingWebServicesRestServicesWeatherdataForecastQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.VisualCrossingWebServices.rest.services.weatherdata.forecast.get({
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

export function getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryOptions(
  options?: Parameters<
    typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
  >[0],
) {
  return {
    queryKey: getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } =
        await client.VisualCrossingWebServices.rest.services.weatherdata.history.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                typeof client.VisualCrossingWebServices.rest.services.weatherdata.history.get
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getVisualCrossingWebServicesRestServicesWeatherdataHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } =
          await client.VisualCrossingWebServices.rest.services.weatherdata.history.get({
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
