import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormatKey() {
  return ['{format}'] as const
}

export function getFormatDriverRaceProjectionsRaceidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DriverRaceProjections']>[0],
) {
  return ['{format}', '/{format}/DriverRaceProjections/{raceid}', params, params2] as const
}

export function getFormatDriverRaceProjectionsRaceidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DriverRaceProjections']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDriverRaceProjectionsRaceidQueryKey>
  >({
    queryKey: getFormatDriverRaceProjectionsRaceidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .DriverRaceProjections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatDriverRaceProjectionsRaceid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DriverRaceProjections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatDriverRaceProjectionsRaceidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatDriverRaceProjectionsRaceidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatDriverRaceProjectionsRaceid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['DriverRaceProjections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatDriverRaceProjectionsRaceidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['DriverRaceProjections']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatDriverRaceProjectionsRaceidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatDriverDriveridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['driver']>[0],
) {
  return ['{format}', '/{format}/driver/{driverid}', params, params2] as const
}

export function getFormatDriverDriveridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['driver']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['driver']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDriverDriveridQueryKey>
  >({
    queryKey: getFormatDriverDriveridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .driver(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatDriverDriverid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['driver']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatDriverDriveridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['driver']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatDriverDriveridQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatDriverDriverid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['driver']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['driver']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatDriverDriveridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['driver']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatDriverDriveridQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatDriversQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/drivers', params] as const
}

export function getFormatDriversQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['drivers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatDriversQueryKey>
  >({
    queryKey: getFormatDriversQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).drivers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatDrivers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatDriversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['drivers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatDriversQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatDrivers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['drivers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatDriversQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['drivers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatDriversQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatRaceresultRaceidQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['raceresult']>[0],
) {
  return ['{format}', '/{format}/raceresult/{raceid}', params, params2] as const
}

export function getFormatRaceresultRaceidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['raceresult']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['raceresult']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRaceresultRaceidQueryKey>
  >({
    queryKey: getFormatRaceresultRaceidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .raceresult(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRaceresultRaceid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['raceresult']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRaceresultRaceidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['raceresult']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRaceresultRaceidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRaceresultRaceid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['raceresult']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['raceresult']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRaceresultRaceidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['raceresult']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRaceresultRaceidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatRacesSeasonQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['races']>[0],
) {
  return ['{format}', '/{format}/races/{season}', params, params2] as const
}

export function getFormatRacesSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['races']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['races']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatRacesSeasonQueryKey>
  >({
    queryKey: getFormatRacesSeasonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .races(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormatRacesSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['races']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRacesSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['races']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFormatRacesSeasonQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFormatRacesSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['races']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['races']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatRacesSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['races']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFormatRacesSeasonQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFormatSeriesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{format}', '/{format}/series', params] as const
}

export function getFormatSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['series']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFormatSeriesQueryKey>
  >({
    queryKey: getFormatSeriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).series.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormatSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatSeriesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormatSeries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['series']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormatSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['series']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatSeriesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
