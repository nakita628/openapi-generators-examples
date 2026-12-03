import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1CinemaDetailSearchCinemaNameQueryKey(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
) {
  return ['api', '/api/v1/cinema-detail/search/{cinema_name}', params] as const
}

export function getApiV1CinemaDetailSearchCinemaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CinemaDetailSearchCinemaNameQueryKey>
  >({
    queryKey: getApiV1CinemaDetailSearchCinemaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cinema-detail']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CinemaDetailSearchCinemaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaDetailSearchCinemaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CinemaDetailSearchCinemaNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CinemaDetailSearchCinemaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaDetailSearchCinemaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CinemaDetailSearchCinemaNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CinemaScheduleSearchMovieTitleQueryKey(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
) {
  return ['api', '/api/v1/cinema-schedule/search/{movie_title}', params] as const
}

export function getApiV1CinemaScheduleSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CinemaScheduleSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1CinemaScheduleSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cinema-schedule']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CinemaScheduleSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaScheduleSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CinemaScheduleSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CinemaScheduleSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaScheduleSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CinemaScheduleSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CinemaScheduleSearchallParamQueryKey(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
) {
  return ['api', '/api/v1/cinema-schedule/searchall/{param}', params] as const
}

export function getApiV1CinemaScheduleSearchallParamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CinemaScheduleSearchallParamQueryKey>
  >({
    queryKey: getApiV1CinemaScheduleSearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cinema-schedule']
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CinemaScheduleSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaScheduleSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CinemaScheduleSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CinemaScheduleSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaScheduleSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CinemaScheduleSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
) {
  return ['api', '/api/v1/cinema-shedule-showtime/search/{movie_title}', params] as const
}

export function getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cinema-shedule-showtime']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CinemaSheduleShowtimeSearchMovieTitle<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CinemaSheduleShowtimeSearchMovieTitle<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CinemaSheduleShowtimeSearchallParamQueryKey(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
) {
  return ['api', '/api/v1/cinema-shedule-showtime/searchall/{param}', params] as const
}

export function getApiV1CinemaSheduleShowtimeSearchallParamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchallParamQueryKey>
  >({
    queryKey: getApiV1CinemaSheduleShowtimeSearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['cinema-shedule-showtime']
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CinemaSheduleShowtimeSearchallParam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CinemaSheduleShowtimeSearchallParamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CinemaSheduleShowtimeSearchallParam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CinemaSheduleShowtimeSearchallParamQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CinemaSearchIdQueryKey(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
) {
  return ['api', '/api/v1/cinema/search/{id}', params] as const
}

export function getApiV1CinemaSearchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.cinema.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CinemaSearchIdQueryKey>
  >({
    queryKey: getApiV1CinemaSearchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.cinema
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CinemaSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.cinema.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CinemaSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CinemaSearchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CinemaSearchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.cinema.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CinemaSearchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyCreditsSearchMovieTitleQueryKey(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
) {
  return ['api', '/api/v1/company-credits/search/{movie_title}', params] as const
}

export function getApiV1CompanyCreditsSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyCreditsSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1CompanyCreditsSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['company-credits']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyCreditsSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyCreditsSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyCreditsSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyCreditsSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyCreditsSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyCreditsSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanyCreditsSearchallParamQueryKey(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
) {
  return ['api', '/api/v1/company-credits/searchall/{param}', params] as const
}

export function getApiV1CompanyCreditsSearchallParamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanyCreditsSearchallParamQueryKey>
  >({
    queryKey: getApiV1CompanyCreditsSearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['company-credits']
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanyCreditsSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyCreditsSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanyCreditsSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanyCreditsSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanyCreditsSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanyCreditsSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1CompanySearchCompanyNameQueryKey(
  params: Parameters<typeof client.api.v1.company.search>[0],
) {
  return ['api', '/api/v1/company/search/{company_name}', params] as const
}

export function getApiV1CompanySearchCompanyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.company.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompanySearchCompanyNameQueryKey>
  >({
    queryKey: getApiV1CompanySearchCompanyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.company
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompanySearchCompanyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanySearchCompanyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompanySearchCompanyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompanySearchCompanyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompanySearchCompanyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.company.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompanySearchCompanyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
) {
  return ['api', '/api/v1/filmography-type/search/{filmography_description}', params] as const
}

export function getApiV1FilmographyTypeSearchFilmographyDescriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey>
  >({
    queryKey: getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['filmography-type']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FilmographyTypeSearchFilmographyDescription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1FilmographyTypeSearchFilmographyDescriptionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1FilmographyTypeSearchFilmographyDescription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1FilmographyTypeSearchFilmographyDescriptionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1FilmographySearchMovieTitleQueryKey(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
) {
  return ['api', '/api/v1/filmography/search/{movie_title}', params] as const
}

export function getApiV1FilmographySearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.filmography.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FilmographySearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1FilmographySearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.filmography
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FilmographySearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FilmographySearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1FilmographySearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1FilmographySearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FilmographySearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1FilmographySearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1FilmographySearchallParamQueryKey(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
) {
  return ['api', '/api/v1/filmography/searchall/{param}', params] as const
}

export function getApiV1FilmographySearchallParamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.filmography.searchall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1FilmographySearchallParamQueryKey>
  >({
    queryKey: getApiV1FilmographySearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.filmography
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1FilmographySearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FilmographySearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1FilmographySearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1FilmographySearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1FilmographySearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1FilmographySearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1GenreTypeSearchGenreDescriptionQueryKey(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
) {
  return ['api', '/api/v1/genre-type/search/{genre_description}', params] as const
}

export function getApiV1GenreTypeSearchGenreDescriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GenreTypeSearchGenreDescriptionQueryKey>
  >({
    queryKey: getApiV1GenreTypeSearchGenreDescriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['genre-type']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GenreTypeSearchGenreDescription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenreTypeSearchGenreDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1GenreTypeSearchGenreDescriptionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1GenreTypeSearchGenreDescription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenreTypeSearchGenreDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1GenreTypeSearchGenreDescriptionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1GenreSearchMovieTitleQueryKey(
  params: Parameters<typeof client.api.v1.genre.search>[0],
) {
  return ['api', '/api/v1/genre/search/{movie_title}', params] as const
}

export function getApiV1GenreSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.genre.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GenreSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1GenreSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.genre
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GenreSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenreSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.genre.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1GenreSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1GenreSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenreSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.genre.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1GenreSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1GenreSearchallMovieGenreTypeQueryKey(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
) {
  return ['api', '/api/v1/genre/searchall/{movie_genre_type}', params] as const
}

export function getApiV1GenreSearchallMovieGenreTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.genre.searchall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GenreSearchallMovieGenreTypeQueryKey>
  >({
    queryKey: getApiV1GenreSearchallMovieGenreTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.genre
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GenreSearchallMovieGenreType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenreSearchallMovieGenreTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.genre.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1GenreSearchallMovieGenreTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1GenreSearchallMovieGenreType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GenreSearchallMovieGenreTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.genre.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1GenreSearchallMovieGenreTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1JobSearchJobTitleQueryKey(
  params: Parameters<typeof client.api.v1.job.search>[0],
) {
  return ['api', '/api/v1/job/search/{job_title}', params] as const
}

export function getApiV1JobSearchJobTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.job.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1JobSearchJobTitleQueryKey>
  >({
    queryKey: getApiV1JobSearchJobTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.job
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1JobSearchJobTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1JobSearchJobTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.job.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1JobSearchJobTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1JobSearchJobTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1JobSearchJobTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.job.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1JobSearchJobTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1JobSearchallCompanyNameQueryKey(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
) {
  return ['api', '/api/v1/job/searchall/{company_name}', params] as const
}

export function getApiV1JobSearchallCompanyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.job.searchall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1JobSearchallCompanyNameQueryKey>
  >({
    queryKey: getApiV1JobSearchallCompanyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.job
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1JobSearchallCompanyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1JobSearchallCompanyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.job.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1JobSearchallCompanyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1JobSearchallCompanyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1JobSearchallCompanyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.job.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1JobSearchallCompanyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MediaSearchMovieTitleQueryKey(
  params: Parameters<typeof client.api.v1.media.search>[0],
) {
  return ['api', '/api/v1/media/search/{movie_title}', params] as const
}

export function getApiV1MediaSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.media.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediaSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1MediaSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.media
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MediaSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.media.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MediaSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MediaSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.media.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MediaSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MediaSearchallUserQueryKey(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
) {
  return ['api', '/api/v1/media/searchall/{user}', params] as const
}

export function getApiV1MediaSearchallUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.media.searchall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediaSearchallUserQueryKey>
  >({
    queryKey: getApiV1MediaSearchallUserQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.media
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MediaSearchallUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaSearchallUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.media.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MediaSearchallUserQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MediaSearchallUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediaSearchallUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.media.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MediaSearchallUserQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MovieCastSearchMovieTitleQueryKey(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
) {
  return ['api', '/api/v1/movie-cast/search/{movie_title}', params] as const
}

export function getApiV1MovieCastSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MovieCastSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1MovieCastSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['movie-cast']
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MovieCastSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MovieCastSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MovieCastSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MovieCastSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MovieCastSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MovieCastSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MovieCastSearchallParamQueryKey(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
) {
  return ['api', '/api/v1/movie-cast/searchall/{param}', params] as const
}

export function getApiV1MovieCastSearchallParamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
  options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MovieCastSearchallParamQueryKey>
  >({
    queryKey: getApiV1MovieCastSearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['movie-cast']
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MovieCastSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MovieCastSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MovieCastSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MovieCastSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MovieCastSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MovieCastSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1MovieSearchMovieTitleQueryKey(
  params: Parameters<typeof client.api.v1.movie.search>[0],
) {
  return ['api', '/api/v1/movie/search/{movie_title}', params] as const
}

export function getApiV1MovieSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.movie.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.movie.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MovieSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1MovieSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.movie
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MovieSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.movie.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MovieSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.movie.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1MovieSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1MovieSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.movie.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MovieSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.movie.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1MovieSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1NewsSearchTitleQueryKey(
  params: Parameters<typeof client.api.v1.news.search>[0],
) {
  return ['api', '/api/v1/news/search/{title}', params] as const
}

export function getApiV1NewsSearchTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.news.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.news.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1NewsSearchTitleQueryKey>
  >({
    queryKey: getApiV1NewsSearchTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.news
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1NewsSearchTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.news.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NewsSearchTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.news.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1NewsSearchTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1NewsSearchTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.news.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1NewsSearchTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.news.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1NewsSearchTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PeopleSearchUserQueryKey(
  params: Parameters<typeof client.api.v1.people.search>[0],
) {
  return ['api', '/api/v1/people/search/{user}', params] as const
}

export function getApiV1PeopleSearchUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.people.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.people.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PeopleSearchUserQueryKey>
  >({
    queryKey: getApiV1PeopleSearchUserQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.people
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1PeopleSearchUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.people.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PeopleSearchUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.people.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1PeopleSearchUserQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1PeopleSearchUser<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.people.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PeopleSearchUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.people.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1PeopleSearchUserQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ShowtimeSearchallParamQueryKey(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
) {
  return ['api', '/api/v1/showtime/searchall/{param}', params] as const
}

export function getApiV1ShowtimeSearchallParamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.showtime.searchall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ShowtimeSearchallParamQueryKey>
  >({
    queryKey: getApiV1ShowtimeSearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.showtime
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ShowtimeSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ShowtimeSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.showtime.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1ShowtimeSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ShowtimeSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ShowtimeSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.showtime.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1ShowtimeSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1WatchlistSearchMovieTitleQueryKey(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
) {
  return ['api', '/api/v1/watchlist/search/{movie_title}', params] as const
}

export function getApiV1WatchlistSearchMovieTitleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.watchlist.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WatchlistSearchMovieTitleQueryKey>
  >({
    queryKey: getApiV1WatchlistSearchMovieTitleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.watchlist
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WatchlistSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchlistSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WatchlistSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WatchlistSearchMovieTitle<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchlistSearchMovieTitleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WatchlistSearchMovieTitleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1WatchlistSearchallParamQueryKey(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
) {
  return ['api', '/api/v1/watchlist/searchall/{param}', params] as const
}

export function getApiV1WatchlistSearchallParamQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WatchlistSearchallParamQueryKey>
  >({
    queryKey: getApiV1WatchlistSearchallParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.watchlist
        .searchall(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WatchlistSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchlistSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WatchlistSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WatchlistSearchallParam<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WatchlistSearchallParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WatchlistSearchallParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
