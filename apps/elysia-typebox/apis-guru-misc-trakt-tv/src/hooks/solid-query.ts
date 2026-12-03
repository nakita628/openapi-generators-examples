import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createCalendarsAllDvdStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calendars.all.dvd>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsAllDvdStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsAllDvdStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsAllMoviesStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calendars.all.movies>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsAllMoviesStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsAllMoviesStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsAllShowsNewStartDateDays<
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
  params: () => Parameters<typeof client.calendars.all.shows.new>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsAllShowsNewStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsAllShowsNewStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsAllShowsPremieresStartDateDays<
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
  params: () => Parameters<typeof client.calendars.all.shows.premieres>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsAllShowsPremieresStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsAllShowsPremieresStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsAllShowsStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calendars.all.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsAllShowsStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsAllShowsStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsMyDvdStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calendars.my.dvd>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsMyDvdStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsMyDvdStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsMyMoviesStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calendars.my.movies>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsMyMoviesStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsMyMoviesStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsMyShowsNewStartDateDays<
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
  params: () => Parameters<typeof client.calendars.my.shows.new>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsMyShowsNewStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsMyShowsNewStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsMyShowsPremieresStartDateDays<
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
  params: () => Parameters<typeof client.calendars.my.shows.premieres>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsMyShowsPremieresStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsMyShowsPremieresStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCalendarsMyShowsStartDateDays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.calendars.my.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCalendarsMyShowsStartDateDaysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCalendarsMyShowsStartDateDaysQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCertificationsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.certifications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCertificationsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certifications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCertificationsTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostCheckin<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkin.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checkin.post>[0]
            options?: Parameters<typeof client.checkin.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCheckinMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCheckin<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkin.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.checkin.delete>[0]
            options?: Parameters<typeof client.checkin.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCheckinMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCommentsRecentCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.comments.recent>[0],
  params2: () => Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsRecentCommentTypeTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommentsRecentCommentTypeTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCommentsTrendingCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.comments.trending>[0],
  params2: () => Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsTrendingCommentTypeTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommentsTrendingCommentTypeTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCommentsUpdatesCommentTypeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.comments.updates>[0],
  params2: () => Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsUpdatesCommentTypeTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommentsUpdatesCommentTypeTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCommentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCommentsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCommentsIdItem<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsIdItemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsIdItemQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostCommentsIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsIdLikeMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteCommentsIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCommentsIdLikeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCommentsIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsIdLikesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createCommentsIdReplies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCommentsIdRepliesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCommentsIdRepliesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostCommentsIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.comments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommentsIdRepliesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCountriesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.countries>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCountriesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.countries>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCountriesTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createGenresType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.genres>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenresTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGenresTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createLanguagesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.languages>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLanguagesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.languages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLanguagesTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createListsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListsPopularQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.popular.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsPopularQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createListsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListsTrendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.trending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsTrendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createListsIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  params2: () => Parameters<ReturnType<typeof client.lists>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListsIdCommentsSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListsIdCommentsSortQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createListsIdItemsType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  params2: () => Parameters<ReturnType<typeof client.lists>['items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListsIdItemsTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getListsIdItemsTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createListsIdLikes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.lists>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getListsIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIdLikesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesAnticipated<
  TData = Extract<
    Awaited<ReturnType<typeof client.movies.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.anticipated.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.movies.anticipated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesAnticipatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.anticipated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesAnticipatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMoviesBoxoffice<
  TData = Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesBoxofficeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.boxoffice.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesBoxofficeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMoviesCollectedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies.collected>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesCollectedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesCollectedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesPlayedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies.played>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesPlayedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesPlayedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesPopular<
  TData = Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesPopularQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.popular.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesPopularQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMoviesRecommendedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies.recommended>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesRecommendedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesRecommendedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesTrending<
  TData = Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesTrendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.trending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesTrendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMoviesUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies.updates.id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesUpdatesIdStartDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesUpdatesIdStartDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies.updates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesUpdatesStartDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesUpdatesStartDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesWatchedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies.watched>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesWatchedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesWatchedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdAliasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdAliasesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  params2: () => Parameters<ReturnType<typeof client.movies>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdCommentsSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesIdCommentsSortQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesIdListsTypeSort<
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
  params: () => Parameters<typeof client.movies>[0],
  params2: () => Parameters<ReturnType<typeof client.movies>['lists']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdListsTypeSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesIdListsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMoviesIdPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdPeopleQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdRatingsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdRelatedQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdReleasesCountry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  params2: () => Parameters<ReturnType<typeof client.movies>['releases']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdReleasesCountryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesIdReleasesCountryQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createMoviesIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdStatsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdStudios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdStudiosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdStudiosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createMoviesIdTranslationsLanguage<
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
  params: () => Parameters<typeof client.movies>[0],
  params2: () => Parameters<ReturnType<typeof client.movies>['translations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdTranslationsLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMoviesIdTranslationsLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMoviesIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.movies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMoviesIdWatchingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMoviesIdWatchingQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNetworksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNetworksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOauthAuthorizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostOauthDeviceCode<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.code.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.oauth.device.code.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.device.code.post>[0]
            options?: Parameters<typeof client.oauth.device.code.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthDeviceCodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostOauthDeviceToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthDeviceTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.revoke.post>[0]
            options?: Parameters<typeof client.oauth.revoke.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthRevokeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPeopleUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people.updates.id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleUpdatesIdStartDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeopleUpdatesIdStartDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPeopleUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people.updates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleUpdatesStartDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeopleUpdatesStartDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPeopleIdListsTypeSort<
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
  params: () => Parameters<typeof client.people>[0],
  params2: () => Parameters<ReturnType<typeof client.people>['lists']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdListsTypeSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPeopleIdListsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPeopleIdMovies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdMoviesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdMoviesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPeopleIdShows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.people>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPeopleIdShowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeopleIdShowsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createRecommendationsMovies<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.movies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.movies.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.movies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecommendationsMoviesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.movies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecommendationsMoviesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteRecommendationsMoviesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recommendations.movies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRecommendationsMoviesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRecommendationsShows<
  TData = Extract<
    Awaited<ReturnType<typeof client.recommendations.shows.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.shows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.shows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecommendationsShowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.shows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecommendationsShowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteRecommendationsShowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.recommendations.shows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteRecommendationsShowsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostScrobblePause<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.pause.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.pause.post>[0]
            options?: Parameters<typeof client.scrobble.pause.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScrobblePauseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostScrobbleStart<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.start.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.start.post>[0]
            options?: Parameters<typeof client.scrobble.start.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScrobbleStartMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostScrobbleStop<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.stop.post>[0]
            options?: Parameters<typeof client.scrobble.stop.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostScrobbleStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSearchIdTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.search>[0],
  params2: () => Parameters<ReturnType<typeof client.search>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchIdTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSearchIdTypeIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSearchType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.search>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsAnticipated<
  TData = Extract<
    Awaited<ReturnType<typeof client.shows.anticipated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.anticipated.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.shows.anticipated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsAnticipatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.anticipated.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsAnticipatedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShowsCollectedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows.collected>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsCollectedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsCollectedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsPlayedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows.played>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsPlayedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsPlayedPeriodQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShowsPopularQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.popular.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsPopularQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShowsRecommendedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows.recommended>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsRecommendedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsRecommendedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getShowsTrendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.trending.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsTrendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createShowsUpdatesIdStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows.updates.id>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsUpdatesIdStartDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsUpdatesIdStartDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsUpdatesStartDate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows.updates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsUpdatesStartDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsUpdatesStartDateQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsWatchedPeriod<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows.watched>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsWatchedPeriodQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsWatchedPeriodQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdAliasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdAliasesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdCertifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdCertificationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdCertificationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdCommentsSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdCommentsSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdCommentsSortQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdLastEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdLastEpisodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdLastEpisodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdListsTypeSort<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['lists']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdListsTypeSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdListsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdNextEpisode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdNextEpisodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdNextEpisodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdPeople<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdPeopleQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdProgressCollection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdProgressCollectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdProgressCollectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdProgressWatched<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdProgressWatchedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdProgressWatchedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostShowsIdProgressWatchedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostShowsIdProgressWatchedResetMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteShowsIdProgressWatchedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteShowsIdProgressWatchedResetMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createShowsIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdRatingsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdRelatedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdRelatedQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdSeasons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdSeasonsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdSeasonsSeason<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonCommentsSort<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonCommentsSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonCommentsSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisode<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodePeople<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['people']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodeRatings<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['ratings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodeStats<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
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
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonEpisodesEpisodeWatching<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['watching']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonListsTypeSort<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0],
  params4: () => Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonListsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonPeople<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonPeopleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonPeopleQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonRatings<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonRatingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonRatingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonStats<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonStatsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonTranslationsLanguage<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonTranslationsLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdSeasonsSeasonWatching<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdSeasonsSeasonWatchingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdSeasonsSeasonWatchingQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdStatsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdStudios<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdStudiosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdStudiosQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createShowsIdTranslationsLanguage<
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
  params: () => Parameters<typeof client.shows>[0],
  params2: () => Parameters<ReturnType<typeof client.shows>['translations']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdTranslationsLanguageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getShowsIdTranslationsLanguageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createShowsIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.shows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getShowsIdWatchingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getShowsIdWatchingQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostSyncCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.collection.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.collection.post>[0]
            options?: Parameters<typeof client.sync.collection.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncCollectionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncCollectionRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncCollectionRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSyncCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.collection>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncCollectionTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSyncCollectionTypeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSyncHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.history.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.history.post>[0]
            options?: Parameters<typeof client.sync.history.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncHistoryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncHistoryRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncHistoryRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSyncHistoryTypeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.history>[0],
  params2: () => Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncHistoryTypeIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSyncHistoryTypeIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createSyncLastActivities<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.last_activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sync.last_activities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sync.last_activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncLastActivitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.last_activities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncLastActivitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createDeleteSyncPlaybackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sync.playback>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSyncPlaybackIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSyncPlaybackType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.playback>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncPlaybackTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncPlaybackTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostSyncRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ratings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.ratings.post>[0]
            options?: Parameters<typeof client.sync.ratings.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncRatingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncRatingsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncRatingsRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSyncRatingsTypeRating<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.ratings>[0],
  params2: () => Parameters<ReturnType<typeof client.sync.ratings>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncRatingsTypeRatingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSyncRatingsTypeRatingQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSyncRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.recommendations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncRecommendationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncRecommendationsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncRecommendationsRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncRecommendationsReorder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncRecommendationsReorderMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSyncRecommendationsTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.recommendations>[0],
  params2: () => Parameters<ReturnType<typeof client.sync.recommendations>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncRecommendationsTypeSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSyncRecommendationsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createSyncWatchedType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.watched>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncWatchedTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncWatchedTypeQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostSyncWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.watchlist.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.watchlist.post>[0]
            options?: Parameters<typeof client.sync.watchlist.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncWatchlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncWatchlistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncWatchlistRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostSyncWatchlistReorder<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSyncWatchlistReorderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSyncWatchlistTypeSort<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sync.watchlist>[0],
  params2: () => Parameters<ReturnType<typeof client.sync.watchlist>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncWatchlistTypeSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSyncWatchlistTypeSortQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersHiddenSection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users.hidden>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersHiddenSectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersHiddenSectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostUsersHiddenSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users.hidden>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersHiddenSectionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUsersHiddenSectionRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users.hidden>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersHiddenSectionRemoveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersRequests<
  TData = Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersRequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUsersRequestsFollowing<
  TData = Extract<
    Awaited<ReturnType<typeof client.users.requests.following.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.following.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.requests.following.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersRequestsFollowingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.following.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersRequestsFollowingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostUsersRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users.requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersRequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteUsersRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users.requests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersRequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersSavedFiltersSection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users.saved_filters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersSavedFiltersSectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersSavedFiltersSectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersSettings<
  TData = Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUsersSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdCollectionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['collection']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdCollectionTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdCollectionTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdCommentsCommentTypeType<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['comments']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdCommentsCommentTypeTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdCommentsCommentTypeTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostUsersIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdFollowMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteUsersIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersIdFollowMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersIdFollowers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdFollowersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdFollowersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdFollowing<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdFollowingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdFollowingQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdFriends<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdFriendsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdFriendsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdHistoryTypeItemId<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['history']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdHistoryTypeItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdHistoryTypeItemIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdLikesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdLikesTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdLikesTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdListsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdListsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostUsersIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdListsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersIdListsCollaborations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdListsCollaborationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdListsCollaborationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostUsersIdListsReorder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdListsReorderMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersIdListsListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdListsListIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdListsListIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutUsersIdListsListIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersIdListsListIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersIdListsListIdCommentsSort<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdListsListIdCommentsSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostUsersIdListsListIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdListsListIdItemsMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUsersIdListsListIdItemsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdListsListIdItemsRemoveMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostUsersIdListsListIdItemsReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdListsListIdItemsReorderMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersIdListsListIdItemsType<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdListsListIdItemsTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostUsersIdListsListIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUsersIdListsListIdLikeMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteUsersIdListsListIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteUsersIdListsListIdLikeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createUsersIdListsListIdLikes<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdListsListIdLikesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdListsListIdLikesQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdRatingsTypeRating<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['ratings']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdRatingsTypeRatingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdRatingsTypeRatingQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdRecommendationsTypeSort<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['recommendations']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdRecommendationsTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdStatsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdWatchedType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['watched']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdWatchedTypeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdWatchedTypeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createUsersIdWatching<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdWatchingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUsersIdWatchingQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createUsersIdWatchlistTypeSort<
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
  params: () => Parameters<typeof client.users>[0],
  params2: () => Parameters<ReturnType<typeof client.users>['watchlist']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUsersIdWatchlistTypeSortQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUsersIdWatchlistTypeSortQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
