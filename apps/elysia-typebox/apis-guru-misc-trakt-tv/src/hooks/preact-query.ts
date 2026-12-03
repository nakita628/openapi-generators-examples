import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getCalendarsKey() {
  return ['calendars'] as const
}

export function getCertificationsKey() {
  return ['certifications'] as const
}

export function getCheckinKey() {
  return ['checkin'] as const
}

export function getCommentsKey() {
  return ['comments'] as const
}

export function getCountriesKey() {
  return ['countries'] as const
}

export function getGenresKey() {
  return ['genres'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getListsKey() {
  return ['lists'] as const
}

export function getMoviesKey() {
  return ['movies'] as const
}

export function getNetworksKey() {
  return ['networks'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getPeopleKey() {
  return ['people'] as const
}

export function getRecommendationsKey() {
  return ['recommendations'] as const
}

export function getScrobbleKey() {
  return ['scrobble'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getShowsKey() {
  return ['shows'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getCalendarsAllDvdStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
) {
  return ['calendars', '/calendars/all/dvd/{start_date}/{days}', params, params2] as const
}

export function getCalendarsAllDvdStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsAllDvdStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsAllDvdStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.all
        .dvd(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsAllDvdStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllDvdStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsAllDvdStartDateDaysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsAllDvdStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllDvdStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsAllDvdStartDateDaysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsAllMoviesStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
) {
  return ['calendars', '/calendars/all/movies/{start_date}/{days}', params, params2] as const
}

export function getCalendarsAllMoviesStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsAllMoviesStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsAllMoviesStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.all
        .movies(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsAllMoviesStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllMoviesStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsAllMoviesStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsAllMoviesStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllMoviesStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsAllMoviesStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsAllShowsNewStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.all.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0],
) {
  return ['calendars', '/calendars/all/shows/new/{start_date}/{days}', params, params2] as const
}

export function getCalendarsAllShowsNewStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsAllShowsNewStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsAllShowsNewStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.all.shows
        .new(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsAllShowsNewStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllShowsNewStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsAllShowsNewStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsAllShowsNewStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllShowsNewStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsAllShowsNewStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsAllShowsPremieresStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.all.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0],
) {
  return [
    'calendars',
    '/calendars/all/shows/premieres/{start_date}/{days}',
    params,
    params2,
  ] as const
}

export function getCalendarsAllShowsPremieresStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsAllShowsPremieresStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsAllShowsPremieresStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.all.shows
        .premieres(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsAllShowsPremieresStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllShowsPremieresStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsAllShowsPremieresStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsAllShowsPremieresStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllShowsPremieresStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsAllShowsPremieresStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsAllShowsStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
) {
  return ['calendars', '/calendars/all/shows/{start_date}/{days}', params, params2] as const
}

export function getCalendarsAllShowsStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsAllShowsStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsAllShowsStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.all
        .shows(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsAllShowsStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllShowsStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsAllShowsStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsAllShowsStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsAllShowsStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsAllShowsStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsMyDvdStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
) {
  return ['calendars', '/calendars/my/dvd/{start_date}/{days}', params, params2] as const
}

export function getCalendarsMyDvdStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsMyDvdStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsMyDvdStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.my
        .dvd(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsMyDvdStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyDvdStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsMyDvdStartDateDaysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsMyDvdStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyDvdStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsMyDvdStartDateDaysQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsMyMoviesStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
) {
  return ['calendars', '/calendars/my/movies/{start_date}/{days}', params, params2] as const
}

export function getCalendarsMyMoviesStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsMyMoviesStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsMyMoviesStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.my
        .movies(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsMyMoviesStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyMoviesStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsMyMoviesStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsMyMoviesStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyMoviesStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsMyMoviesStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsMyShowsNewStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.my.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0],
) {
  return ['calendars', '/calendars/my/shows/new/{start_date}/{days}', params, params2] as const
}

export function getCalendarsMyShowsNewStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsMyShowsNewStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsMyShowsNewStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.my.shows
        .new(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsMyShowsNewStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyShowsNewStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsMyShowsNewStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsMyShowsNewStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyShowsNewStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsMyShowsNewStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsMyShowsPremieresStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.my.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0],
) {
  return [
    'calendars',
    '/calendars/my/shows/premieres/{start_date}/{days}',
    params,
    params2,
  ] as const
}

export function getCalendarsMyShowsPremieresStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsMyShowsPremieresStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsMyShowsPremieresStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.my.shows
        .premieres(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsMyShowsPremieresStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyShowsPremieresStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsMyShowsPremieresStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsMyShowsPremieresStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows.premieres>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyShowsPremieresStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsMyShowsPremieresStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCalendarsMyShowsStartDateDaysQueryKey(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
) {
  return ['calendars', '/calendars/my/shows/{start_date}/{days}', params, params2] as const
}

export function getCalendarsMyShowsStartDateDaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCalendarsMyShowsStartDateDaysQueryKey>
  >({
    queryKey: getCalendarsMyShowsStartDateDaysQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.calendars.my
        .shows(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCalendarsMyShowsStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyShowsStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCalendarsMyShowsStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCalendarsMyShowsStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCalendarsMyShowsStartDateDaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCalendarsMyShowsStartDateDaysQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCertificationsTypeQueryKey(params: Parameters<typeof client.certifications>[0]) {
  return ['certifications', '/certifications/{type}', params] as const
}

export function getCertificationsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certifications>[0],
  options?: Parameters<ReturnType<typeof client.certifications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCertificationsTypeQueryKey>
  >({
    queryKey: getCertificationsTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .certifications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCertificationsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certifications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificationsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCertificationsTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCertificationsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certifications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCertificationsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCertificationsTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCheckinMutationKey() {
  return ['checkin', '/checkin', 'POST'] as const
}

export function getPostCheckinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checkin.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.checkin.post>[0]
      options?: Parameters<typeof client.checkin.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCheckinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCheckin<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.checkin.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.checkin.post>[0]
          options?: Parameters<typeof client.checkin.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCheckinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCheckinMutationKey() {
  return ['checkin', '/checkin', 'DELETE'] as const
}

export function getDeleteCheckinMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.checkin.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.checkin.delete>[0]
      options?: Parameters<typeof client.checkin.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCheckinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.checkin.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCheckin<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.checkin.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.checkin.delete>[0]
          options?: Parameters<typeof client.checkin.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCheckinMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommentsMutationKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function getPostCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.comments.post>[0]
          options?: Parameters<typeof client.comments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsRecentCommentTypeTypeQueryKey(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/recent/{comment_type}/{type}', params, params2, keyArgs] as const
}

export function getCommentsRecentCommentTypeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsRecentCommentTypeTypeQueryKey>
  >({
    queryKey: getCommentsRecentCommentTypeTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comments
        .recent(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsRecentCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsRecentCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommentsRecentCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommentsRecentCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsRecentCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommentsRecentCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommentsTrendingCommentTypeTypeQueryKey(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/trending/{comment_type}/{type}', params, params2, keyArgs] as const
}

export function getCommentsTrendingCommentTypeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsTrendingCommentTypeTypeQueryKey>
  >({
    queryKey: getCommentsTrendingCommentTypeTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comments
        .trending(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsTrendingCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsTrendingCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommentsTrendingCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommentsTrendingCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsTrendingCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommentsTrendingCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommentsUpdatesCommentTypeTypeQueryKey(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/updates/{comment_type}/{type}', params, params2, keyArgs] as const
}

export function getCommentsUpdatesCommentTypeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsUpdatesCommentTypeTypeQueryKey>
  >({
    queryKey: getCommentsUpdatesCommentTypeTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.comments
        .updates(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsUpdatesCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsUpdatesCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommentsUpdatesCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommentsUpdatesCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsUpdatesCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommentsUpdatesCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCommentsIdQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}', params] as const
}

export function getCommentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdQueryKey>
  >({
    queryKey: getCommentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutCommentsIdMutationKey() {
  return ['comments', '/comments/{id}', 'PUT'] as const
}

export function getPutCommentsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.comments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.comments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommentsIdMutationKey() {
  return ['comments', '/comments/{id}', 'DELETE'] as const
}

export function getDeleteCommentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsIdItemQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}/item', params] as const
}

export function getCommentsIdItemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdItemQueryKey>
  >({
    queryKey: getCommentsIdItemQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .item.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsIdItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsIdItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsIdItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdItemQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsIdItemQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommentsIdLikeMutationKey() {
  return ['comments', '/comments/{id}/like', 'POST'] as const
}

export function getPostCommentsIdLikeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['like']['post']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['like']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).like.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommentsIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.comments>['like']['post']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['like']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsIdLikeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCommentsIdLikeMutationKey() {
  return ['comments', '/comments/{id}/like', 'DELETE'] as const
}

export function getDeleteCommentsIdLikeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommentsIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).like.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommentsIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommentsIdLikeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommentsIdLikesQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}/likes', params] as const
}

export function getCommentsIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdLikesQueryKey>
  >({
    queryKey: getCommentsIdLikesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsIdLikesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsIdLikesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCommentsIdRepliesQueryKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}/replies', params] as const
}

export function getCommentsIdRepliesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommentsIdRepliesQueryKey>
  >({
    queryKey: getCommentsIdRepliesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .comments(params)
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommentsIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommentsIdRepliesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommentsIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommentsIdRepliesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommentsIdRepliesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommentsIdRepliesMutationKey() {
  return ['comments', '/comments/{id}/replies', 'POST'] as const
}

export function getPostCommentsIdRepliesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.comments>['replies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.comments>['replies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommentsIdRepliesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.comments(params).replies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommentsIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.comments>['replies']['post']>[0]
          options?: Parameters<ReturnType<typeof client.comments>['replies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommentsIdRepliesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCountriesTypeQueryKey(params: Parameters<typeof client.countries>[0]) {
  return ['countries', '/countries/{type}', params] as const
}

export function getCountriesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.countries>[0],
  options?: Parameters<ReturnType<typeof client.countries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCountriesTypeQueryKey>
  >({
    queryKey: getCountriesTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .countries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCountriesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.countries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCountriesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCountriesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCountriesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.countries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCountriesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCountriesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGenresTypeQueryKey(params: Parameters<typeof client.genres>[0]) {
  return ['genres', '/genres/{type}', params] as const
}

export function getGenresTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: Parameters<ReturnType<typeof client.genres>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenresTypeQueryKey>
  >({
    queryKey: getGenresTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .genres(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGenresType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenresTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGenresTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGenresType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGenresTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGenresTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLanguagesTypeQueryKey(params: Parameters<typeof client.languages>[0]) {
  return ['languages', '/languages/{type}', params] as const
}

export function getLanguagesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.languages>[0],
  options?: Parameters<ReturnType<typeof client.languages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesTypeQueryKey>
  >({
    queryKey: getLanguagesTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .languages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLanguagesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.languages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLanguagesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLanguagesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.languages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLanguagesTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsPopularQueryKey() {
  return ['lists', '/lists/popular'] as const
}

export function getListsPopularQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(options?: Parameters<typeof client.lists.popular.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsPopularQueryKey>
  >({
    queryKey: getListsPopularQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsTrendingQueryKey() {
  return ['lists', '/lists/trending'] as const
}

export function getListsTrendingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.lists.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsTrendingQueryKey>
  >({
    queryKey: getListsTrendingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useListsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getListsTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsIdQueryKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{id}', params] as const
}

export function getListsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdQueryKey>
  >({
    queryKey: getListsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getListsIdCommentsSortQueryKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
) {
  return ['lists', '/lists/{id}/comments/{sort}', params, params2] as const
}

export function getListsIdCommentsSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdCommentsSortQueryKey>
  >({
    queryKey: getListsIdCommentsSortQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListsIdCommentsSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListsIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListsIdCommentsSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getListsIdItemsTypeQueryKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
) {
  return ['lists', '/lists/{id}/items/{type}', params, params2] as const
}

export function getListsIdItemsTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdItemsTypeQueryKey>
  >({
    queryKey: getListsIdItemsTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdItemsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdItemsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getListsIdItemsTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseListsIdItemsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdItemsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getListsIdItemsTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getListsIdLikesQueryKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{id}/likes', params] as const
}

export function getListsIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getListsIdLikesQueryKey>
  >({
    queryKey: getListsIdLikesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .lists(params)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useListsIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getListsIdLikesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseListsIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getListsIdLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getListsIdLikesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesAnticipatedQueryKey() {
  return ['movies', '/movies/anticipated'] as const
}

export function getMoviesAnticipatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.movies.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.anticipated.get>>['error'], null>,
>(options?: Parameters<typeof client.movies.anticipated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesAnticipatedQueryKey>
  >({
    queryKey: getMoviesAnticipatedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies.anticipated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesAnticipated<
  TData = Extract<
    Awaited<ReturnType<typeof client.movies.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.anticipated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesAnticipatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.anticipated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesAnticipatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesAnticipated<
  TData = Extract<
    Awaited<ReturnType<typeof client.movies.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.anticipated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesAnticipatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.anticipated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesAnticipatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesBoxofficeQueryKey() {
  return ['movies', '/movies/boxoffice'] as const
}

export function getMoviesBoxofficeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(options?: Parameters<typeof client.movies.boxoffice.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesBoxofficeQueryKey>
  >({
    queryKey: getMoviesBoxofficeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies.boxoffice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesBoxoffice<
  TData = Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesBoxofficeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.boxoffice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesBoxofficeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesBoxoffice<
  TData = Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesBoxofficeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.boxoffice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesBoxofficeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesCollectedPeriodQueryKey(
  params: Parameters<typeof client.movies.collected>[0],
) {
  return ['movies', '/movies/collected/{period}', params] as const
}

export function getMoviesCollectedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.collected>[0],
  options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesCollectedPeriodQueryKey>
  >({
    queryKey: getMoviesCollectedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies
        .collected(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesCollectedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.collected>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesCollectedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesCollectedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesCollectedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.collected>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesCollectedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesCollectedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesPlayedPeriodQueryKey(params: Parameters<typeof client.movies.played>[0]) {
  return ['movies', '/movies/played/{period}', params] as const
}

export function getMoviesPlayedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.played>[0],
  options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesPlayedPeriodQueryKey>
  >({
    queryKey: getMoviesPlayedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies
        .played(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesPlayedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.played>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesPlayedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesPlayedPeriodQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesPlayedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.played>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesPlayedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesPlayedPeriodQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesPopularQueryKey() {
  return ['movies', '/movies/popular'] as const
}

export function getMoviesPopularQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(options?: Parameters<typeof client.movies.popular.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesPopularQueryKey>
  >({
    queryKey: getMoviesPopularQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesPopular<
  TData = Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesPopular<
  TData = Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesRecommendedPeriodQueryKey(
  params: Parameters<typeof client.movies.recommended>[0],
) {
  return ['movies', '/movies/recommended/{period}', params] as const
}

export function getMoviesRecommendedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.recommended>[0],
  options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesRecommendedPeriodQueryKey>
  >({
    queryKey: getMoviesRecommendedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies
        .recommended(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesRecommendedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.recommended>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesRecommendedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesRecommendedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesRecommendedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.recommended>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesRecommendedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesRecommendedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesTrendingQueryKey() {
  return ['movies', '/movies/trending'] as const
}

export function getMoviesTrendingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.movies.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesTrendingQueryKey>
  >({
    queryKey: getMoviesTrendingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesTrending<
  TData = Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesTrending<
  TData = Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesUpdatesIdStartDateQueryKey(
  params: Parameters<typeof client.movies.updates.id>[0],
) {
  return ['movies', '/movies/updates/id/{start_date}', params] as const
}

export function getMoviesUpdatesIdStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates.id>[0],
  options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesUpdatesIdStartDateQueryKey>
  >({
    queryKey: getMoviesUpdatesIdStartDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies.updates
        .id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates.id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesUpdatesIdStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesUpdatesIdStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates.id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesUpdatesIdStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesUpdatesIdStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesUpdatesStartDateQueryKey(
  params: Parameters<typeof client.movies.updates>[0],
) {
  return ['movies', '/movies/updates/{start_date}', params] as const
}

export function getMoviesUpdatesStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates>[0],
  options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesUpdatesStartDateQueryKey>
  >({
    queryKey: getMoviesUpdatesStartDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies
        .updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesUpdatesStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesUpdatesStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesUpdatesStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesUpdatesStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesWatchedPeriodQueryKey(
  params: Parameters<typeof client.movies.watched>[0],
) {
  return ['movies', '/movies/watched/{period}', params] as const
}

export function getMoviesWatchedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.watched>[0],
  options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesWatchedPeriodQueryKey>
  >({
    queryKey: getMoviesWatchedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.movies
        .watched(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesWatchedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.watched>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesWatchedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesWatchedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesWatchedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.watched>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesWatchedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesWatchedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesIdQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}', params] as const
}

export function getMoviesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdQueryKey>
  >({
    queryKey: getMoviesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdAliasesQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/aliases', params] as const
}

export function getMoviesIdAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdAliasesQueryKey>
  >({
    queryKey: getMoviesIdAliasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdAliasesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdAliasesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdCommentsSortQueryKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
) {
  return ['movies', '/movies/{id}/comments/{sort}', params, params2] as const
}

export function getMoviesIdCommentsSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdCommentsSortQueryKey>
  >({
    queryKey: getMoviesIdCommentsSortQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesIdCommentsSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesIdCommentsSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesIdListsTypeSortQueryKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0],
) {
  return ['movies', '/movies/{id}/lists/{type}/{sort}', params, params2, params3] as const
}

export function getMoviesIdListsTypeSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdListsTypeSortQueryKey>
  >({
    queryKey: getMoviesIdListsTypeSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .lists(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdListsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesIdListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesIdListsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesIdListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesIdPeopleQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/people', params] as const
}

export function getMoviesIdPeopleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdPeopleQueryKey>
  >({
    queryKey: getMoviesIdPeopleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdPeopleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdPeopleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdRatingsQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/ratings', params] as const
}

export function getMoviesIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdRatingsQueryKey>
  >({
    queryKey: getMoviesIdRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdRelatedQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/related', params] as const
}

export function getMoviesIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdRelatedQueryKey>
  >({
    queryKey: getMoviesIdRelatedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdReleasesCountryQueryKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
) {
  return ['movies', '/movies/{id}/releases/{country}', params, params2] as const
}

export function getMoviesIdReleasesCountryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdReleasesCountryQueryKey>
  >({
    queryKey: getMoviesIdReleasesCountryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .releases(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdReleasesCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdReleasesCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesIdReleasesCountryQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesIdReleasesCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdReleasesCountryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesIdReleasesCountryQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesIdStatsQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/stats', params] as const
}

export function getMoviesIdStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdStatsQueryKey>
  >({
    queryKey: getMoviesIdStatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdStudiosQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/studios', params] as const
}

export function getMoviesIdStudiosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdStudiosQueryKey>
  >({
    queryKey: getMoviesIdStudiosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .studios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdStudios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdStudiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdStudiosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdStudios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdStudiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdStudiosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMoviesIdTranslationsLanguageQueryKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['translations']>[0],
) {
  return ['movies', '/movies/{id}/translations/{language}', params, params2] as const
}

export function getMoviesIdTranslationsLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['translations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdTranslationsLanguageQueryKey>
  >({
    queryKey: getMoviesIdTranslationsLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .translations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdTranslationsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['translations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMoviesIdTranslationsLanguageQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMoviesIdTranslationsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['translations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMoviesIdTranslationsLanguageQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMoviesIdWatchingQueryKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/watching', params] as const
}

export function getMoviesIdWatchingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMoviesIdWatchingQueryKey>
  >({
    queryKey: getMoviesIdWatchingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .movies(params)
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMoviesIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMoviesIdWatchingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMoviesIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMoviesIdWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMoviesIdWatchingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNetworksQueryKey() {
  return ['networks', '/networks'] as const
}

export function getNetworksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(options?: Parameters<typeof client.networks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksQueryKey>
  >({
    queryKey: getNetworksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOauthAuthorizeQueryKey(
  options: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOauthAuthorizeQueryKey>
  >({
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOauthDeviceCodeMutationKey() {
  return ['oauth', '/oauth/device/code', 'POST'] as const
}

export function getPostOauthDeviceCodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.device.code.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.device.code.post>[0]
      options?: Parameters<typeof client.oauth.device.code.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthDeviceCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.device.code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthDeviceCode<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.device.code.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.device.code.post>[0]
          options?: Parameters<typeof client.oauth.device.code.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthDeviceCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthDeviceTokenMutationKey() {
  return ['oauth', '/oauth/device/token', 'POST'] as const
}

export function getPostOauthDeviceTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.device.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.device.token.post>[0]
      options?: Parameters<typeof client.oauth.device.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthDeviceTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.device.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthDeviceToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.oauth.device.token.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.device.token.post>[0]
          options?: Parameters<typeof client.oauth.device.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthDeviceTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthRevokeMutationKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function getPostOauthRevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.revoke.post>[0]
          options?: Parameters<typeof client.oauth.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthRevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.post>[0]
          options?: Parameters<typeof client.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPeopleUpdatesIdStartDateQueryKey(
  params: Parameters<typeof client.people.updates.id>[0],
) {
  return ['people', '/people/updates/id/{start_date}', params] as const
}

export function getPeopleUpdatesIdStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates.id>[0],
  options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleUpdatesIdStartDateQueryKey>
  >({
    queryKey: getPeopleUpdatesIdStartDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people.updates
        .id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates.id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleUpdatesIdStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPeopleUpdatesIdStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePeopleUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates.id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleUpdatesIdStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPeopleUpdatesIdStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPeopleUpdatesStartDateQueryKey(
  params: Parameters<typeof client.people.updates>[0],
) {
  return ['people', '/people/updates/{start_date}', params] as const
}

export function getPeopleUpdatesStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates>[0],
  options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleUpdatesStartDateQueryKey>
  >({
    queryKey: getPeopleUpdatesStartDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.people
        .updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleUpdatesStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPeopleUpdatesStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePeopleUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleUpdatesStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPeopleUpdatesStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPeopleIdQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}', params] as const
}

export function getPeopleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdQueryKey>
  >({
    queryKey: getPeopleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeopleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeopleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPeopleIdListsTypeSortQueryKey(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0],
) {
  return ['people', '/people/{id}/lists/{type}/{sort}', params, params2, params3] as const
}

export function getPeopleIdListsTypeSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdListsTypeSortQueryKey>
  >({
    queryKey: getPeopleIdListsTypeSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .lists(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleIdListsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPeopleIdListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePeopleIdListsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPeopleIdListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPeopleIdMoviesQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/movies', params] as const
}

export function getPeopleIdMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdMoviesQueryKey>
  >({
    queryKey: getPeopleIdMoviesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeopleIdMoviesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeopleIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeopleIdMoviesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPeopleIdShowsQueryKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/shows', params] as const
}

export function getPeopleIdShowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPeopleIdShowsQueryKey>
  >({
    queryKey: getPeopleIdShowsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .people(params)
        .shows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePeopleIdShows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPeopleIdShowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePeopleIdShows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPeopleIdShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPeopleIdShowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecommendationsMoviesQueryKey(
  options?: Parameters<typeof client.recommendations.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/movies', keyArgs] as const
}

export function getRecommendationsMoviesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.movies.get>>['error'], null>,
>(options?: Parameters<typeof client.recommendations.movies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.movies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecommendationsMoviesQueryKey>
  >({
    queryKey: getRecommendationsMoviesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recommendations.movies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecommendationsMovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recommendations.movies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecommendationsMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecommendationsMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecommendationsMovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.movies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recommendations.movies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecommendationsMoviesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecommendationsMoviesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRecommendationsMoviesIdMutationKey() {
  return ['recommendations', '/recommendations/movies/{id}', 'DELETE'] as const
}

export function getDeleteRecommendationsMoviesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recommendations.movies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecommendationsMoviesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recommendations.movies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecommendationsMoviesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recommendations.movies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecommendationsMoviesIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRecommendationsShowsQueryKey(
  options?: Parameters<typeof client.recommendations.shows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/shows', keyArgs] as const
}

export function getRecommendationsShowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.shows.get>>['error'], null>,
>(options?: Parameters<typeof client.recommendations.shows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.recommendations.shows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecommendationsShowsQueryKey>
  >({
    queryKey: getRecommendationsShowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recommendations.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecommendationsShows<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recommendations.shows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecommendationsShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecommendationsShowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecommendationsShows<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.shows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recommendations.shows.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecommendationsShowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecommendationsShowsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteRecommendationsShowsIdMutationKey() {
  return ['recommendations', '/recommendations/shows/{id}', 'DELETE'] as const
}

export function getDeleteRecommendationsShowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.recommendations.shows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRecommendationsShowsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recommendations.shows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRecommendationsShowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.recommendations.shows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRecommendationsShowsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScrobblePauseMutationKey() {
  return ['scrobble', '/scrobble/pause', 'POST'] as const
}

export function getPostScrobblePauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrobble.pause.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrobble.pause.post>[0]
      options?: Parameters<typeof client.scrobble.pause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrobblePauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrobble.pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrobblePause<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scrobble.pause.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scrobble.pause.post>[0]
          options?: Parameters<typeof client.scrobble.pause.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrobblePauseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScrobbleStartMutationKey() {
  return ['scrobble', '/scrobble/start', 'POST'] as const
}

export function getPostScrobbleStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrobble.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrobble.start.post>[0]
      options?: Parameters<typeof client.scrobble.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrobbleStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrobble.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrobbleStart<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scrobble.start.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scrobble.start.post>[0]
          options?: Parameters<typeof client.scrobble.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrobbleStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScrobbleStopMutationKey() {
  return ['scrobble', '/scrobble/stop', 'POST'] as const
}

export function getPostScrobbleStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scrobble.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scrobble.stop.post>[0]
      options?: Parameters<typeof client.scrobble.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScrobbleStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scrobble.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScrobbleStop<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scrobble.stop.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scrobble.stop.post>[0]
          options?: Parameters<typeof client.scrobble.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScrobbleStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchIdTypeIdQueryKey(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{id_type}/{id}', params, params2, keyArgs] as const
}

export function getSearchIdTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchIdTypeIdQueryKey>
  >({
    queryKey: getSearchIdTypeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .search(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSearchIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSearchIdTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSearchIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchIdTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSearchIdTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSearchTypeQueryKey(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{type}', params, keyArgs] as const
}

export function getSearchTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchTypeQueryKey>
  >({
    queryKey: getSearchTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSearchType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsAnticipatedQueryKey() {
  return ['shows', '/shows/anticipated'] as const
}

export function getShowsAnticipatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.shows.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.anticipated.get>>['error'], null>,
>(options?: Parameters<typeof client.shows.anticipated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsAnticipatedQueryKey>
  >({
    queryKey: getShowsAnticipatedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows.anticipated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShowsAnticipated<
  TData = Extract<
    Awaited<ReturnType<typeof client.shows.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.anticipated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsAnticipatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.anticipated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsAnticipatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsAnticipated<
  TData = Extract<
    Awaited<ReturnType<typeof client.shows.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.anticipated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsAnticipatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.anticipated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsAnticipatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsCollectedPeriodQueryKey(
  params: Parameters<typeof client.shows.collected>[0],
) {
  return ['shows', '/shows/collected/{period}', params] as const
}

export function getShowsCollectedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.collected>[0],
  options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsCollectedPeriodQueryKey>
  >({
    queryKey: getShowsCollectedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows
        .collected(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsCollectedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.collected>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsCollectedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsCollectedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsCollectedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.collected>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsCollectedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsCollectedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsPlayedPeriodQueryKey(params: Parameters<typeof client.shows.played>[0]) {
  return ['shows', '/shows/played/{period}', params] as const
}

export function getShowsPlayedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.played>[0],
  options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsPlayedPeriodQueryKey>
  >({
    queryKey: getShowsPlayedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows
        .played(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsPlayedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.played>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsPlayedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsPlayedPeriodQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsPlayedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.played>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsPlayedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsPlayedPeriodQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsPopularQueryKey() {
  return ['shows', '/shows/popular'] as const
}

export function getShowsPopularQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(options?: Parameters<typeof client.shows.popular.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsPopularQueryKey>
  >({
    queryKey: getShowsPopularQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShowsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsPopularQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsPopularQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsRecommendedPeriodQueryKey(
  params: Parameters<typeof client.shows.recommended>[0],
) {
  return ['shows', '/shows/recommended/{period}', params] as const
}

export function getShowsRecommendedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.recommended>[0],
  options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsRecommendedPeriodQueryKey>
  >({
    queryKey: getShowsRecommendedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows
        .recommended(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsRecommendedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.recommended>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsRecommendedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsRecommendedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsRecommendedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.recommended>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsRecommendedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsRecommendedPeriodQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsTrendingQueryKey() {
  return ['shows', '/shows/trending'] as const
}

export function getShowsTrendingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(options?: Parameters<typeof client.shows.trending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsTrendingQueryKey>
  >({
    queryKey: getShowsTrendingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useShowsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getShowsTrendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsTrendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsUpdatesIdStartDateQueryKey(
  params: Parameters<typeof client.shows.updates.id>[0],
) {
  return ['shows', '/shows/updates/id/{start_date}', params] as const
}

export function getShowsUpdatesIdStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates.id>[0],
  options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsUpdatesIdStartDateQueryKey>
  >({
    queryKey: getShowsUpdatesIdStartDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows.updates
        .id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates.id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsUpdatesIdStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsUpdatesIdStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates.id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsUpdatesIdStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsUpdatesIdStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsUpdatesStartDateQueryKey(
  params: Parameters<typeof client.shows.updates>[0],
) {
  return ['shows', '/shows/updates/{start_date}', params] as const
}

export function getShowsUpdatesStartDateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates>[0],
  options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsUpdatesStartDateQueryKey>
  >({
    queryKey: getShowsUpdatesStartDateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows
        .updates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsUpdatesStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsUpdatesStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsUpdatesStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsUpdatesStartDateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsWatchedPeriodQueryKey(params: Parameters<typeof client.shows.watched>[0]) {
  return ['shows', '/shows/watched/{period}', params] as const
}

export function getShowsWatchedPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.watched>[0],
  options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsWatchedPeriodQueryKey>
  >({
    queryKey: getShowsWatchedPeriodQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.shows
        .watched(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsWatchedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.watched>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsWatchedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsWatchedPeriodQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsWatchedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.watched>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsWatchedPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsWatchedPeriodQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}', params] as const
}

export function getShowsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdQueryKey>
  >({
    queryKey: getShowsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdAliasesQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/aliases', params] as const
}

export function getShowsIdAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdAliasesQueryKey>
  >({
    queryKey: getShowsIdAliasesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdAliasesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdAliasesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdCertificationsQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/certifications', params] as const
}

export function getShowsIdCertificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdCertificationsQueryKey>
  >({
    queryKey: getShowsIdCertificationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .certifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdCertifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdCertificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdCertificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdCertifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdCertificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdCertificationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdCommentsSortQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
) {
  return ['shows', '/shows/{id}/comments/{sort}', params, params2] as const
}

export function getShowsIdCommentsSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdCommentsSortQueryKey>
  >({
    queryKey: getShowsIdCommentsSortQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .comments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdCommentsSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdCommentsSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdLastEpisodeQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/last_episode', params] as const
}

export function getShowsIdLastEpisodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdLastEpisodeQueryKey>
  >({
    queryKey: getShowsIdLastEpisodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .last_episode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdLastEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdLastEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdLastEpisodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdLastEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdLastEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdLastEpisodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdListsTypeSortQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0],
) {
  return ['shows', '/shows/{id}/lists/{type}/{sort}', params, params2, params3] as const
}

export function getShowsIdListsTypeSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdListsTypeSortQueryKey>
  >({
    queryKey: getShowsIdListsTypeSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .lists(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdListsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdListsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdNextEpisodeQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/next_episode', params] as const
}

export function getShowsIdNextEpisodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdNextEpisodeQueryKey>
  >({
    queryKey: getShowsIdNextEpisodeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .next_episode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdNextEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdNextEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdNextEpisodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdNextEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdNextEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdNextEpisodeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdPeopleQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/people', params] as const
}

export function getShowsIdPeopleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdPeopleQueryKey>
  >({
    queryKey: getShowsIdPeopleQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdPeopleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdPeopleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdProgressCollectionQueryKey(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/progress/collection', params, keyArgs] as const
}

export function getShowsIdProgressCollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdProgressCollectionQueryKey>
  >({
    queryKey: getShowsIdProgressCollectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .progress.collection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdProgressCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdProgressCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdProgressCollectionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdProgressCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdProgressCollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdProgressCollectionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdProgressWatchedQueryKey(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/progress/watched', params, keyArgs] as const
}

export function getShowsIdProgressWatchedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdProgressWatchedQueryKey>
  >({
    queryKey: getShowsIdProgressWatchedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .progress.watched.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdProgressWatched<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdProgressWatchedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdProgressWatchedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdProgressWatched<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdProgressWatchedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdProgressWatchedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostShowsIdProgressWatchedResetMutationKey() {
  return ['shows', '/shows/{id}/progress/watched/reset', 'POST'] as const
}

export function getPostShowsIdProgressWatchedResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShowsIdProgressWatchedResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shows(params).progress.watched.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShowsIdProgressWatchedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostShowsIdProgressWatchedResetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShowsIdProgressWatchedResetMutationKey() {
  return ['shows', '/shows/{id}/progress/watched/reset', 'DELETE'] as const
}

export function getDeleteShowsIdProgressWatchedResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.shows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShowsIdProgressWatchedResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .shows(params)
        .progress.watched.reset.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShowsIdProgressWatchedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteShowsIdProgressWatchedResetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShowsIdRatingsQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/ratings', params] as const
}

export function getShowsIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdRatingsQueryKey>
  >({
    queryKey: getShowsIdRatingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdRelatedQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/related', params] as const
}

export function getShowsIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdRelatedQueryKey>
  >({
    queryKey: getShowsIdRelatedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdSeasonsQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/seasons', params] as const
}

export function getShowsIdSeasonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsQueryKey>
  >({
    queryKey: getShowsIdSeasonsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdSeasonsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdSeasonsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/seasons/{season}', params, params2, keyArgs] as const
}

export function getShowsIdSeasonsSeasonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonCommentsSortQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/comments/{sort}',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonCommentsSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonCommentsSortQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonCommentsSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .comments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonCommentsSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonCommentsSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonCommentsSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonCommentsSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
  >[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/comments/{sort}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
            >['comments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .comments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                >['comments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                >['comments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >
  >[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/lists/{type}/{sort}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['lists']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .lists(params4)(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                  >['lists']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                  >['lists']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        params5,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/people',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['people']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['people']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['people']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['people']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodePeople<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['people']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['people']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['people']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['people']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodePeople<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['people']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['people']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['people']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['people']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/ratings',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['ratings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['ratings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['ratings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['ratings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodeRatings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['ratings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['ratings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['ratings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['ratings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodeRatings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['ratings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['ratings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['ratings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['ratings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/stats',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['stats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodeStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodeStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['stats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['stats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['stats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
  >[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/translations/{language}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['translations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['translations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
            >['translations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .translations(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['translations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['translations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                >['translations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['translations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['translations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['translations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                >['translations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['translations']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/watching',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['watching']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['watching']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
    >['watching']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
          >['watching']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .episodes(params3)
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonEpisodesEpisodeWatching<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['watching']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['watching']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['watching']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['watching']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonEpisodesEpisodeWatching<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['watching']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['watching']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['watching']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['watching']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonListsTypeSortQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
  >[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/lists/{type}/{sort}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getShowsIdSeasonsSeasonListsTypeSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonListsTypeSortQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonListsTypeSortQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .lists(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonListsTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonListsTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonListsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonListsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonPeopleQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/people', params, params2] as const
}

export function getShowsIdSeasonsSeasonPeopleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonPeopleQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonPeopleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonPeopleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonPeopleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonPeopleQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonRatingsQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/ratings', params, params2] as const
}

export function getShowsIdSeasonsSeasonRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonRatingsQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonRatingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonRatingsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonRatingsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonStatsQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/stats', params, params2] as const
}

export function getShowsIdSeasonsSeasonStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonStatsQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonStatsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonStatsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonStatsQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonTranslationsLanguageQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0],
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/translations/{language}',
    params,
    params2,
    params3,
  ] as const
}

export function getShowsIdSeasonsSeasonTranslationsLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonTranslationsLanguageQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonTranslationsLanguageQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .translations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonTranslationsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonTranslationsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonTranslationsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonTranslationsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonWatchingQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/watching', params, params2] as const
}

export function getShowsIdSeasonsSeasonWatchingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdSeasonsSeasonWatchingQueryKey>
  >({
    queryKey: getShowsIdSeasonsSeasonWatchingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .seasons(params2)
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdSeasonsSeasonWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdSeasonsSeasonWatchingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdSeasonsSeasonWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdSeasonsSeasonWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdSeasonsSeasonWatchingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdStatsQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/stats', params] as const
}

export function getShowsIdStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdStatsQueryKey>
  >({
    queryKey: getShowsIdStatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdStudiosQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/studios', params] as const
}

export function getShowsIdStudiosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdStudiosQueryKey>
  >({
    queryKey: getShowsIdStudiosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .studios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdStudios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdStudiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdStudiosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdStudios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdStudiosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdStudiosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getShowsIdTranslationsLanguageQueryKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['translations']>[0],
) {
  return ['shows', '/shows/{id}/translations/{language}', params, params2] as const
}

export function getShowsIdTranslationsLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['translations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdTranslationsLanguageQueryKey>
  >({
    queryKey: getShowsIdTranslationsLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .translations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdTranslationsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['translations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getShowsIdTranslationsLanguageQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseShowsIdTranslationsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['translations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getShowsIdTranslationsLanguageQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getShowsIdWatchingQueryKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/watching', params] as const
}

export function getShowsIdWatchingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getShowsIdWatchingQueryKey>
  >({
    queryKey: getShowsIdWatchingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .shows(params)
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useShowsIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getShowsIdWatchingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseShowsIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getShowsIdWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getShowsIdWatchingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSyncCollectionMutationKey() {
  return ['sync', '/sync/collection', 'POST'] as const
}

export function getPostSyncCollectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.collection.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.collection.post>[0]
      options?: Parameters<typeof client.sync.collection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.collection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.collection.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.collection.post>[0]
          options?: Parameters<typeof client.sync.collection.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncCollectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncCollectionRemoveMutationKey() {
  return ['sync', '/sync/collection/remove', 'POST'] as const
}

export function getPostSyncCollectionRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sync.collection.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sync.collection.remove.post>[0]
      options?: Parameters<typeof client.sync.collection.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncCollectionRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.collection.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncCollectionRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.collection.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.collection.remove.post>[0]
          options?: Parameters<typeof client.sync.collection.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncCollectionRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncCollectionTypeQueryKey(
  params: Parameters<typeof client.sync.collection>[0],
) {
  return ['sync', '/sync/collection/{type}', params] as const
}

export function getSyncCollectionTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.collection>[0],
  options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncCollectionTypeQueryKey>
  >({
    queryKey: getSyncCollectionTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .collection(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.collection>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSyncCollectionTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.collection>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSyncCollectionTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSyncHistoryMutationKey() {
  return ['sync', '/sync/history', 'POST'] as const
}

export function getPostSyncHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.history.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.history.post>[0]
      options?: Parameters<typeof client.sync.history.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.history.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.history.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.history.post>[0]
          options?: Parameters<typeof client.sync.history.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncHistoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncHistoryRemoveMutationKey() {
  return ['sync', '/sync/history/remove', 'POST'] as const
}

export function getPostSyncHistoryRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.history.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.history.remove.post>[0]
      options?: Parameters<typeof client.sync.history.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncHistoryRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.history.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncHistoryRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.history.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.history.remove.post>[0]
          options?: Parameters<typeof client.sync.history.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncHistoryRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncHistoryTypeIdQueryKey(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/history/{type}/{id}', params, params2, keyArgs] as const
}

export function getSyncHistoryTypeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncHistoryTypeIdQueryKey>
  >({
    queryKey: getSyncHistoryTypeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .history(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncHistoryTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncHistoryTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSyncHistoryTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSyncHistoryTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncHistoryTypeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSyncHistoryTypeIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSyncLastActivitiesQueryKey() {
  return ['sync', '/sync/last_activities'] as const
}

export function getSyncLastActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.last_activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.last_activities.get>>['error'], null>,
>(options?: Parameters<typeof client.sync.last_activities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sync.last_activities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSyncLastActivitiesQueryKey>
  >({
    queryKey: getSyncLastActivitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync.last_activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSyncLastActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.last_activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.last_activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.last_activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncLastActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.last_activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSyncLastActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncLastActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.last_activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.last_activities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.last_activities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncLastActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.last_activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSyncLastActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSyncPlaybackIdMutationKey() {
  return ['sync', '/sync/playback/{id}', 'DELETE'] as const
}

export function getDeleteSyncPlaybackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sync.playback>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSyncPlaybackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.playback(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSyncPlaybackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSyncPlaybackIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncPlaybackTypeQueryKey(
  params: Parameters<typeof client.sync.playback>[0],
  options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/playback/{type}', params, keyArgs] as const
}

export function getSyncPlaybackTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncPlaybackTypeQueryKey>
  >({
    queryKey: getSyncPlaybackTypeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .playback(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncPlaybackType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncPlaybackTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSyncPlaybackTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncPlaybackType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncPlaybackTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSyncPlaybackTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSyncRatingsMutationKey() {
  return ['sync', '/sync/ratings', 'POST'] as const
}

export function getPostSyncRatingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.ratings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.ratings.post>[0]
      options?: Parameters<typeof client.sync.ratings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncRatingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.ratings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.ratings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.ratings.post>[0]
          options?: Parameters<typeof client.sync.ratings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncRatingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncRatingsRemoveMutationKey() {
  return ['sync', '/sync/ratings/remove', 'POST'] as const
}

export function getPostSyncRatingsRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.ratings.remove.post>[0]
      options?: Parameters<typeof client.sync.ratings.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncRatingsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.ratings.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncRatingsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.ratings.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.ratings.remove.post>[0]
          options?: Parameters<typeof client.sync.ratings.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncRatingsRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncRatingsTypeRatingQueryKey(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
) {
  return ['sync', '/sync/ratings/{type}/{rating}', params, params2] as const
}

export function getSyncRatingsTypeRatingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncRatingsTypeRatingQueryKey>
  >({
    queryKey: getSyncRatingsTypeRatingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .ratings(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncRatingsTypeRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncRatingsTypeRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSyncRatingsTypeRatingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSyncRatingsTypeRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncRatingsTypeRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSyncRatingsTypeRatingQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSyncRecommendationsMutationKey() {
  return ['sync', '/sync/recommendations', 'POST'] as const
}

export function getPostSyncRecommendationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.recommendations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.recommendations.post>[0]
      options?: Parameters<typeof client.sync.recommendations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.recommendations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.recommendations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.recommendations.post>[0]
          options?: Parameters<typeof client.sync.recommendations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncRecommendationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncRecommendationsRemoveMutationKey() {
  return ['sync', '/sync/recommendations/remove', 'POST'] as const
}

export function getPostSyncRecommendationsRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sync.recommendations.remove.post>[0]
      options?: Parameters<typeof client.sync.recommendations.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncRecommendationsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.recommendations.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncRecommendationsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.recommendations.remove.post>[0]
          options?: Parameters<typeof client.sync.recommendations.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncRecommendationsRemoveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncRecommendationsReorderMutationKey() {
  return ['sync', '/sync/recommendations/reorder', 'POST'] as const
}

export function getPostSyncRecommendationsReorderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sync.recommendations.reorder.post>[0]
      options?: Parameters<typeof client.sync.recommendations.reorder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncRecommendationsReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.recommendations.reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncRecommendationsReorder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.recommendations.reorder.post>[0]
          options?: Parameters<typeof client.sync.recommendations.reorder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncRecommendationsReorderMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncRecommendationsTypeSortQueryKey(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
) {
  return ['sync', '/sync/recommendations/{type}/{sort}', params, params2] as const
}

export function getSyncRecommendationsTypeSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncRecommendationsTypeSortQueryKey>
  >({
    queryKey: getSyncRecommendationsTypeSortQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .recommendations(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncRecommendationsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncRecommendationsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSyncRecommendationsTypeSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSyncRecommendationsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncRecommendationsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSyncRecommendationsTypeSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSyncWatchedTypeQueryKey(params: Parameters<typeof client.sync.watched>[0]) {
  return ['sync', '/sync/watched/{type}', params] as const
}

export function getSyncWatchedTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watched>[0],
  options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncWatchedTypeQueryKey>
  >({
    queryKey: getSyncWatchedTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .watched(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncWatchedType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watched>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncWatchedTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSyncWatchedTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncWatchedType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watched>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncWatchedTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSyncWatchedTypeQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSyncWatchlistMutationKey() {
  return ['sync', '/sync/watchlist', 'POST'] as const
}

export function getPostSyncWatchlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.watchlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.watchlist.post>[0]
      options?: Parameters<typeof client.sync.watchlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncWatchlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.watchlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.sync.watchlist.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.sync.watchlist.post>[0]
          options?: Parameters<typeof client.sync.watchlist.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncWatchlistMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncWatchlistRemoveMutationKey() {
  return ['sync', '/sync/watchlist/remove', 'POST'] as const
}

export function getPostSyncWatchlistRemoveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sync.watchlist.remove.post>[0]
      options?: Parameters<typeof client.sync.watchlist.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncWatchlistRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.watchlist.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncWatchlistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.watchlist.remove.post>[0]
          options?: Parameters<typeof client.sync.watchlist.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncWatchlistRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSyncWatchlistReorderMutationKey() {
  return ['sync', '/sync/watchlist/reorder', 'POST'] as const
}

export function getPostSyncWatchlistReorderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sync.watchlist.reorder.post>[0]
      options?: Parameters<typeof client.sync.watchlist.reorder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSyncWatchlistReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.watchlist.reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSyncWatchlistReorder<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.watchlist.reorder.post>[0]
          options?: Parameters<typeof client.sync.watchlist.reorder.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSyncWatchlistReorderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSyncWatchlistTypeSortQueryKey(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
) {
  return ['sync', '/sync/watchlist/{type}/{sort}', params, params2] as const
}

export function getSyncWatchlistTypeSortQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncWatchlistTypeSortQueryKey>
  >({
    queryKey: getSyncWatchlistTypeSortQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync
        .watchlist(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSyncWatchlistTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncWatchlistTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSyncWatchlistTypeSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSyncWatchlistTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncWatchlistTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSyncWatchlistTypeSortQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersHiddenSectionQueryKey(
  params: Parameters<typeof client.users.hidden>[0],
  options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/hidden/{section}', params, keyArgs] as const
}

export function getUsersHiddenSectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersHiddenSectionQueryKey>
  >({
    queryKey: getUsersHiddenSectionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users
        .hidden(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersHiddenSection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersHiddenSectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersHiddenSectionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersHiddenSection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersHiddenSectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersHiddenSectionQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersHiddenSectionMutationKey() {
  return ['users', '/users/hidden/{section}', 'POST'] as const
}

export function getPostUsersHiddenSectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.hidden>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users.hidden>['post']>[0]
      options?: Parameters<ReturnType<typeof client.users.hidden>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersHiddenSectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.hidden(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersHiddenSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users.hidden>['post']>[0]
          options?: Parameters<ReturnType<typeof client.users.hidden>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersHiddenSectionMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersHiddenSectionRemoveMutationKey() {
  return ['users', '/users/hidden/{section}/remove', 'POST'] as const
}

export function getPostUsersHiddenSectionRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.hidden>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersHiddenSectionRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.hidden(params).remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersHiddenSectionRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersHiddenSectionRemoveMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersRequestsQueryKey() {
  return ['users', '/users/requests'] as const
}

export function getUsersRequestsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(options?: Parameters<typeof client.users.requests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersRequestsQueryKey>
  >({
    queryKey: getUsersRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersRequests<
  TData = Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersRequests<
  TData = Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersRequestsFollowingQueryKey() {
  return ['users', '/users/requests/following'] as const
}

export function getUsersRequestsFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.requests.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.following.get>>['error'], null>,
>(options?: Parameters<typeof client.users.requests.following.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.requests.following.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersRequestsFollowingQueryKey>
  >({
    queryKey: getUsersRequestsFollowingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.requests.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersRequestsFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.requests.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.requests.following.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersRequestsFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersRequestsFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersRequestsFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.requests.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.following.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.users.requests.following.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersRequestsFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersRequestsFollowingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersRequestsIdMutationKey() {
  return ['users', '/users/requests/{id}', 'POST'] as const
}

export function getPostUsersRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.requests>['post']>[0]
      options?: Parameters<ReturnType<typeof client.users.requests>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.requests(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.requests>['post']>[0]
          options?: Parameters<ReturnType<typeof client.users.requests>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersRequestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersRequestsIdMutationKey() {
  return ['users', '/users/requests/{id}', 'DELETE'] as const
}

export function getDeleteUsersRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users.requests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users.requests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users.requests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.requests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users.requests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users.requests>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users.requests>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersRequestsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersSavedFiltersSectionQueryKey(
  params: Parameters<typeof client.users.saved_filters>[0],
) {
  return ['users', '/users/saved_filters/{section}', params] as const
}

export function getUsersSavedFiltersSectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.saved_filters>[0],
  options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSavedFiltersSectionQueryKey>
  >({
    queryKey: getUsersSavedFiltersSectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users
        .saved_filters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersSavedFiltersSection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.saved_filters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSavedFiltersSectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersSavedFiltersSectionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersSavedFiltersSection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.saved_filters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSavedFiltersSectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersSavedFiltersSectionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersSettingsQueryKey() {
  return ['users', '/users/settings'] as const
}

export function getUsersSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.users.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersSettingsQueryKey>
  >({
    queryKey: getUsersSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersSettings<
  TData = Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersSettings<
  TData = Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdCollectionTypeQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
) {
  return ['users', '/users/{id}/collection/{type}', params, params2] as const
}

export function getUsersIdCollectionTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdCollectionTypeQueryKey>
  >({
    queryKey: getUsersIdCollectionTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .collection(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdCollectionTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdCollectionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdCollectionTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdCommentsCommentTypeTypeQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id}/comments/{comment_type}/{type}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdCommentsCommentTypeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdCommentsCommentTypeTypeQueryKey>
  >({
    queryKey: getUsersIdCommentsCommentTypeTypeQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .comments(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdCommentsCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdCommentsCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdCommentsCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdCommentsCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['comments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdCommentsCommentTypeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdCommentsCommentTypeTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdFollowMutationKey() {
  return ['users', '/users/{id}/follow', 'POST'] as const
}

export function getPostUsersIdFollowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['follow']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['follow']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdFollowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).follow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['follow']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['follow']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdFollowMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdFollowMutationKey() {
  return ['users', '/users/{id}/follow', 'DELETE'] as const
}

export function getDeleteUsersIdFollowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdFollowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).follow.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdFollowMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdFollowersQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/followers', params] as const
}

export function getUsersIdFollowersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdFollowersQueryKey>
  >({
    queryKey: getUsersIdFollowersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdFollowersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdFollowersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdFollowingQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/following', params] as const
}

export function getUsersIdFollowingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdFollowingQueryKey>
  >({
    queryKey: getUsersIdFollowingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdFollowingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdFollowingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdFollowingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdFriendsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/friends', params] as const
}

export function getUsersIdFriendsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdFriendsQueryKey>
  >({
    queryKey: getUsersIdFriendsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .friends.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdFriends<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdFriendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdFriendsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdFriends<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdFriendsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdFriendsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdHistoryTypeItemIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['history']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id}/history/{type}/{item_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getUsersIdHistoryTypeItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['history']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdHistoryTypeItemIdQueryKey>
  >({
    queryKey: getUsersIdHistoryTypeItemIdQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .history(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdHistoryTypeItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['history']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdHistoryTypeItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdHistoryTypeItemIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdHistoryTypeItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['history']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdHistoryTypeItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdHistoryTypeItemIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdLikesTypeQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
) {
  return ['users', '/users/{id}/likes/{type}', params, params2] as const
}

export function getUsersIdLikesTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdLikesTypeQueryKey>
  >({
    queryKey: getUsersIdLikesTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .likes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdLikesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdLikesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdLikesTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdLikesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdLikesTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdLikesTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdListsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/lists', params] as const
}

export function getUsersIdListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdListsQueryKey>
  >({
    queryKey: getUsersIdListsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdListsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersIdListsMutationKey() {
  return ['users', '/users/{id}/lists', 'POST'] as const
}

export function getPostUsersIdListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['lists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['lists']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdListsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdListsCollaborationsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/lists/collaborations', params] as const
}

export function getUsersIdListsCollaborationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdListsCollaborationsQueryKey>
  >({
    queryKey: getUsersIdListsCollaborationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .lists.collaborations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdListsCollaborations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdListsCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdListsCollaborations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdListsCollaborationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdListsReorderMutationKey() {
  return ['users', '/users/{id}/lists/reorder', 'POST'] as const
}

export function getPostUsersIdListsReorderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdListsReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists.reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdListsReorder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdListsReorderMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdListsListIdQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}', params, params2] as const
}

export function getUsersIdListsListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdListsListIdQueryKey>
  >({
    queryKey: getUsersIdListsListIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .lists(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdListsListIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdListsListIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUsersIdListsListIdMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}', 'PUT'] as const
}

export function getPutUsersIdListsListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUsersIdListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUsersIdListsListIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdListsListIdMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}', 'DELETE'] as const
}

export function getDeleteUsersIdListsListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdListsListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdListsListIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdListsListIdCommentsSortQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}/comments/{sort}', params, params2, params3] as const
}

export function getUsersIdListsListIdCommentsSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdListsListIdCommentsSortQueryKey>
  >({
    queryKey: getUsersIdListsListIdCommentsSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .lists(params2)
        .comments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdListsListIdCommentsSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdListsListIdCommentsSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdListsListIdCommentsSort<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdCommentsSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdListsListIdCommentsSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdListsListIdItemsMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}/items', 'POST'] as const
}

export function getPostUsersIdListsListIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdListsListIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists(params2).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdListsListIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdListsListIdItemsMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersIdListsListIdItemsRemoveMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}/items/remove', 'POST'] as const
}

export function getPostUsersIdListsListIdItemsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdListsListIdItemsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .lists(params2)
        .items.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdListsListIdItemsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdListsListIdItemsRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersIdListsListIdItemsReorderMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}/items/reorder', 'POST'] as const
}

export function getPostUsersIdListsListIdItemsReorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdListsListIdItemsReorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .users(params)
        .lists(params2)
        .items.reorder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdListsListIdItemsReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdListsListIdItemsReorderMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdListsListIdItemsTypeQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}/items/{type}', params, params2, params3] as const
}

export function getUsersIdListsListIdItemsTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdListsListIdItemsTypeQueryKey>
  >({
    queryKey: getUsersIdListsListIdItemsTypeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .lists(params2)
        .items(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdListsListIdItemsType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdItemsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdListsListIdItemsTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdListsListIdItemsType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdItemsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdListsListIdItemsTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsersIdListsListIdLikeMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}/like', 'POST'] as const
}

export function getPostUsersIdListsListIdLikeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersIdListsListIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists(params2).like.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersIdListsListIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersIdListsListIdLikeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersIdListsListIdLikeMutationKey() {
  return ['users', '/users/{id}/lists/{list_id}/like', 'DELETE'] as const
}

export function getDeleteUsersIdListsListIdLikeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersIdListsListIdLikeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).lists(params2).like.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersIdListsListIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersIdListsListIdLikeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdListsListIdLikesQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}/likes', params, params2] as const
}

export function getUsersIdListsListIdLikesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdListsListIdLikesQueryKey>
  >({
    queryKey: getUsersIdListsListIdLikesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .lists(params2)
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdListsListIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdListsListIdLikesQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdListsListIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdListsListIdLikesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdListsListIdLikesQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdRatingsTypeRatingQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ratings']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0],
) {
  return ['users', '/users/{id}/ratings/{type}/{rating}', params, params2, params3] as const
}

export function getUsersIdRatingsTypeRatingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ratings']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdRatingsTypeRatingQueryKey>
  >({
    queryKey: getUsersIdRatingsTypeRatingQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .ratings(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdRatingsTypeRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ratings']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdRatingsTypeRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdRatingsTypeRatingQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdRatingsTypeRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ratings']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdRatingsTypeRatingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdRatingsTypeRatingQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdRecommendationsTypeSortQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['recommendations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0],
) {
  return ['users', '/users/{id}/recommendations/{type}/{sort}', params, params2, params3] as const
}

export function getUsersIdRecommendationsTypeSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['recommendations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdRecommendationsTypeSortQueryKey>
  >({
    queryKey: getUsersIdRecommendationsTypeSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .recommendations(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdRecommendationsTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['recommendations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdRecommendationsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdRecommendationsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdRecommendationsTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['recommendations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdRecommendationsTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdRecommendationsTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdStatsQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/stats', params] as const
}

export function getUsersIdStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdStatsQueryKey>
  >({
    queryKey: getUsersIdStatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdWatchedTypeQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
) {
  return ['users', '/users/{id}/watched/{type}', params, params2] as const
}

export function getUsersIdWatchedTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdWatchedTypeQueryKey>
  >({
    queryKey: getUsersIdWatchedTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .watched(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdWatchedType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWatchedTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdWatchedTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdWatchedType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWatchedTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdWatchedTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUsersIdWatchingQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/watching', params] as const
}

export function getUsersIdWatchingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdWatchingQueryKey>
  >({
    queryKey: getUsersIdWatchingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdWatchingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWatchingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdWatchingQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdWatchlistTypeSortQueryKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0],
) {
  return ['users', '/users/{id}/watchlist/{type}/{sort}', params, params2, params3] as const
}

export function getUsersIdWatchlistTypeSortQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdWatchlistTypeSortQueryKey>
  >({
    queryKey: getUsersIdWatchlistTypeSortQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .watchlist(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdWatchlistTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWatchlistTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUsersIdWatchlistTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUsersIdWatchlistTypeSort<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdWatchlistTypeSortQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUsersIdWatchlistTypeSortQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
