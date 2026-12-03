import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.dvd>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.dvd>>[0]>,
) {
  return [
    'calendars',
    '/calendars/all/dvd/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsAllDvdStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.dvd>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.dvd>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsAllDvdStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.all
        .dvd(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.dvd>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.dvd>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsAllDvdStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsAllDvdStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.all
          .dvd(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsAllMoviesStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.movies>>[0]>,
) {
  return [
    'calendars',
    '/calendars/all/movies/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsAllMoviesStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.movies>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsAllMoviesStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.all
        .movies(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.movies>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsAllMoviesStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsAllMoviesStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.all
          .movies(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsAllShowsNewStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows.new>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0]>,
) {
  return [
    'calendars',
    '/calendars/all/shows/new/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsAllShowsNewStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows.new>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsAllShowsNewStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.all.shows
        .new(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows.new>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsAllShowsNewStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsAllShowsNewStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.all.shows
          .new(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsAllShowsPremieresStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows.premieres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0]>,
) {
  return [
    'calendars',
    '/calendars/all/shows/premieres/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsAllShowsPremieresStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows.premieres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCalendarsAllShowsPremieresStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.all.shows
        .premieres(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows.premieres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows.premieres>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsAllShowsPremieresStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsAllShowsPremieresStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.all.shows
          .premieres(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsAllShowsStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows>>[0]>,
) {
  return [
    'calendars',
    '/calendars/all/shows/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsAllShowsStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsAllShowsStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.all
        .shows(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.all.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.all.shows>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsAllShowsStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsAllShowsStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.all
          .shows(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsMyDvdStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.dvd>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.dvd>>[0]>,
) {
  return [
    'calendars',
    '/calendars/my/dvd/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsMyDvdStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.dvd>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.dvd>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsMyDvdStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.my
        .dvd(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.dvd>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.dvd>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsMyDvdStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsMyDvdStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.my
          .dvd(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsMyMoviesStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.movies>>[0]>,
) {
  return [
    'calendars',
    '/calendars/my/movies/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsMyMoviesStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.movies>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsMyMoviesStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.my
        .movies(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.movies>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsMyMoviesStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsMyMoviesStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.my
          .movies(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsMyShowsNewStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows.new>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0]>,
) {
  return [
    'calendars',
    '/calendars/my/shows/new/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsMyShowsNewStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows.new>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsMyShowsNewStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.my.shows
        .new(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows.new>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsMyShowsNewStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsMyShowsNewStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.my.shows
          .new(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsMyShowsPremieresStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows.premieres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0]>,
) {
  return [
    'calendars',
    '/calendars/my/shows/premieres/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsMyShowsPremieresStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows.premieres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCalendarsMyShowsPremieresStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.my.shows
        .premieres(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows.premieres>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows.premieres>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsMyShowsPremieresStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsMyShowsPremieresStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.my.shows
          .premieres(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCalendarsMyShowsStartDateDaysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows>>[0]>,
) {
  return [
    'calendars',
    '/calendars/my/shows/{start_date}/{days}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCalendarsMyShowsStartDateDaysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCalendarsMyShowsStartDateDaysQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.calendars.my
        .shows(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.calendars.my.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.calendars.my.shows>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCalendarsMyShowsStartDateDaysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCalendarsMyShowsStartDateDaysQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.calendars.my
          .shows(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCertificationsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.certifications>[0]>,
) {
  return ['certifications', '/certifications/{type}', toValue(params)] as const
}

export function getCertificationsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.certifications>[0]>,
  options?: Parameters<ReturnType<typeof client.certifications>['get']>[0],
) {
  return {
    queryKey: computed(() => getCertificationsTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .certifications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.certifications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCertificationsTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.certifications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCertificationsTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .certifications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkin.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.checkin.post>[0]
            options?: Parameters<typeof client.checkin.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.checkin.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.checkin.delete>[0]
            options?: Parameters<typeof client.checkin.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments.recent>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.recent>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'comments',
    '/comments/recent/{comment_type}/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommentsRecentCommentTypeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments.recent>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.recent>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsRecentCommentTypeTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comments
        .recent(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments.recent>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.recent>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsRecentCommentTypeTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommentsRecentCommentTypeTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comments
          .recent(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommentsTrendingCommentTypeTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments.trending>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.trending>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'comments',
    '/comments/trending/{comment_type}/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommentsTrendingCommentTypeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments.trending>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.trending>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsTrendingCommentTypeTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comments
        .trending(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments.trending>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.trending>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsTrendingCommentTypeTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommentsTrendingCommentTypeTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comments
          .trending(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommentsUpdatesCommentTypeTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments.updates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.updates>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'comments',
    '/comments/updates/{comment_type}/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommentsUpdatesCommentTypeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments.updates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.updates>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsUpdatesCommentTypeTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.comments
        .updates(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments.updates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.comments.updates>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsUpdatesCommentTypeTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommentsUpdatesCommentTypeTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.comments
          .updates(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{id}', toValue(params)] as const
}

export function getCommentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCommentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCommentsIdMutationKey() {
  return ['comments', '/comments/{id}', 'PUT'] as const
}

export function getPutCommentsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCommentsIdItemQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{id}/item', toValue(params)] as const
}

export function getCommentsIdItemQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsIdItemQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .item.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsIdItemQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsIdItemQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .item.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).like.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).like.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCommentsIdLikesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{id}/likes', toValue(params)] as const
}

export function getCommentsIdLikesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsIdLikesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsIdLikesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsIdLikesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .likes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCommentsIdRepliesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
) {
  return ['comments', '/comments/{id}/replies', toValue(params)] as const
}

export function getCommentsIdRepliesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0],
) {
  return {
    queryKey: computed(() => getCommentsIdRepliesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .comments(toValue(params))
        .replies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCommentsIdRepliesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCommentsIdRepliesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .comments(toValue(params))
          .replies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>) {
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
      const { data, error } = await client.comments(toValue(params)).replies.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.comments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCountriesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.countries>[0]>,
) {
  return ['countries', '/countries/{type}', toValue(params)] as const
}

export function getCountriesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.countries>[0]>,
  options?: Parameters<ReturnType<typeof client.countries>['get']>[0],
) {
  return {
    queryKey: computed(() => getCountriesTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .countries(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCountriesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.countries>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCountriesTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.countries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCountriesTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .countries(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenresTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.genres>[0]>,
) {
  return ['genres', '/genres/{type}', toValue(params)] as const
}

export function getGenresTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.genres>[0]>,
  options?: Parameters<ReturnType<typeof client.genres>['get']>[0],
) {
  return {
    queryKey: computed(() => getGenresTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .genres(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGenresType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.genres>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenresTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGenresTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .genres(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLanguagesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.languages>[0]>,
) {
  return ['languages', '/languages/{type}', toValue(params)] as const
}

export function getLanguagesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.languages>[0]>,
  options?: Parameters<ReturnType<typeof client.languages>['get']>[0],
) {
  return {
    queryKey: computed(() => getLanguagesTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .languages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLanguagesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.languages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLanguagesTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.languages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLanguagesTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .languages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListsPopularQueryKey() {
  return ['lists', '/lists/popular'] as const
}

export function getListsPopularQueryOptions(
  options?: Parameters<typeof client.lists.popular.get>[0],
) {
  return {
    queryKey: getListsPopularQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lists.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
          ReturnType<typeof getListsPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListsPopularQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lists.popular.get({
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

export function getListsTrendingQueryKey() {
  return ['lists', '/lists/trending'] as const
}

export function getListsTrendingQueryOptions(
  options?: Parameters<typeof client.lists.trending.get>[0],
) {
  return {
    queryKey: getListsTrendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.lists.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useListsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
          ReturnType<typeof getListsTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getListsTrendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.lists.trending.get({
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

export function getListsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>) {
  return ['lists', '/lists/{id}', toValue(params)] as const
}

export function getListsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useListsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListsIdCommentsSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['comments']>[0]>,
) {
  return ['lists', '/lists/{id}/comments/{sort}', toValue(params), toValue(params2)] as const
}

export function getListsIdCommentsSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['comments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdCommentsSortQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .comments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdCommentsSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListsIdCommentsSortQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .comments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListsIdItemsTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['items']>[0]>,
) {
  return ['lists', '/lists/{id}/items/{type}', toValue(params), toValue(params2)] as const
}

export function getListsIdItemsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdItemsTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.lists>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdItemsTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getListsIdItemsTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getListsIdLikesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
) {
  return ['lists', '/lists/{id}/likes', toValue(params)] as const
}

export function getListsIdLikesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0],
) {
  return {
    queryKey: computed(() => getListsIdLikesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .lists(toValue(params))
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.lists>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getListsIdLikesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getListsIdLikesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .lists(toValue(params))
          .likes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesAnticipatedQueryKey() {
  return ['movies', '/movies/anticipated'] as const
}

export function getMoviesAnticipatedQueryOptions(
  options?: Parameters<typeof client.movies.anticipated.get>[0],
) {
  return {
    queryKey: getMoviesAnticipatedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies.anticipated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.movies.anticipated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.movies.anticipated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesAnticipatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.anticipated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoviesAnticipatedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies.anticipated.get({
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

export function getMoviesBoxofficeQueryKey() {
  return ['movies', '/movies/boxoffice'] as const
}

export function getMoviesBoxofficeQueryOptions(
  options?: Parameters<typeof client.movies.boxoffice.get>[0],
) {
  return {
    queryKey: getMoviesBoxofficeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies.boxoffice.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMoviesBoxoffice<
  TData = Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
          ReturnType<typeof getMoviesBoxofficeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.boxoffice.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoviesBoxofficeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies.boxoffice.get({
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

export function getMoviesCollectedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.collected>[0]>,
) {
  return ['movies', '/movies/collected/{period}', toValue(params)] as const
}

export function getMoviesCollectedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.collected>[0]>,
  options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesCollectedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies
        .collected(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies.collected>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesCollectedPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesCollectedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies
          .collected(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesPlayedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.played>[0]>,
) {
  return ['movies', '/movies/played/{period}', toValue(params)] as const
}

export function getMoviesPlayedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.played>[0]>,
  options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesPlayedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies
        .played(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies.played>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesPlayedPeriodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesPlayedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies
          .played(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesPopularQueryKey() {
  return ['movies', '/movies/popular'] as const
}

export function getMoviesPopularQueryOptions(
  options?: Parameters<typeof client.movies.popular.get>[0],
) {
  return {
    queryKey: getMoviesPopularQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMoviesPopular<
  TData = Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
          ReturnType<typeof getMoviesPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoviesPopularQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies.popular.get({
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

export function getMoviesRecommendedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.recommended>[0]>,
) {
  return ['movies', '/movies/recommended/{period}', toValue(params)] as const
}

export function getMoviesRecommendedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.recommended>[0]>,
  options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesRecommendedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies
        .recommended(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies.recommended>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesRecommendedPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesRecommendedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies
          .recommended(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesTrendingQueryKey() {
  return ['movies', '/movies/trending'] as const
}

export function getMoviesTrendingQueryOptions(
  options?: Parameters<typeof client.movies.trending.get>[0],
) {
  return {
    queryKey: getMoviesTrendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMoviesTrending<
  TData = Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
          ReturnType<typeof getMoviesTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.movies.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMoviesTrendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies.trending.get({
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

export function getMoviesUpdatesIdStartDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.updates.id>[0]>,
) {
  return ['movies', '/movies/updates/id/{start_date}', toValue(params)] as const
}

export function getMoviesUpdatesIdStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.updates.id>[0]>,
  options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesUpdatesIdStartDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies.updates
        .id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies.updates.id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesUpdatesIdStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesUpdatesIdStartDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies.updates
          .id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesUpdatesStartDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.updates>[0]>,
) {
  return ['movies', '/movies/updates/{start_date}', toValue(params)] as const
}

export function getMoviesUpdatesStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.updates>[0]>,
  options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesUpdatesStartDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies
        .updates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies.updates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesUpdatesStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesUpdatesStartDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies
          .updates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesWatchedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.watched>[0]>,
) {
  return ['movies', '/movies/watched/{period}', toValue(params)] as const
}

export function getMoviesWatchedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies.watched>[0]>,
  options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesWatchedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.movies
        .watched(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies.watched>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesWatchedPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesWatchedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.movies
          .watched(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>) {
  return ['movies', '/movies/{id}', toValue(params)] as const
}

export function getMoviesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMoviesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdAliasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/aliases', toValue(params)] as const
}

export function getMoviesIdAliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdAliasesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdAliasesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdCommentsSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['comments']>[0]>,
) {
  return ['movies', '/movies/{id}/comments/{sort}', toValue(params), toValue(params2)] as const
}

export function getMoviesIdCommentsSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['comments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdCommentsSortQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .comments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdCommentsSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesIdCommentsSortQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .comments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdListsTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0]>,
) {
  return [
    'movies',
    '/movies/{id}/lists/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getMoviesIdListsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdListsTypeSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .lists(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdListsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesIdListsTypeSortQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .lists(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdPeopleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/people', toValue(params)] as const
}

export function getMoviesIdPeopleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdPeopleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdPeopleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .people.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/ratings', toValue(params)] as const
}

export function getMoviesIdRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdRelatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/related', toValue(params)] as const
}

export function getMoviesIdRelatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdRelatedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdRelatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdRelatedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .related.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdReleasesCountryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['releases']>[0]>,
) {
  return ['movies', '/movies/{id}/releases/{country}', toValue(params), toValue(params2)] as const
}

export function getMoviesIdReleasesCountryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['releases']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdReleasesCountryQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .releases(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['releases']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdReleasesCountryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesIdReleasesCountryQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .releases(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/stats', toValue(params)] as const
}

export function getMoviesIdStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdStatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdStatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdStudiosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/studios', toValue(params)] as const
}

export function getMoviesIdStudiosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdStudiosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .studios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdStudiosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdStudiosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .studios.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdTranslationsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['translations']>[0]>,
) {
  return [
    'movies',
    '/movies/{id}/translations/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMoviesIdTranslationsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['translations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdTranslationsLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .translations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.movies>['translations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdTranslationsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMoviesIdTranslationsLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .translations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMoviesIdWatchingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
) {
  return ['movies', '/movies/{id}/watching', toValue(params)] as const
}

export function getMoviesIdWatchingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0],
) {
  return {
    queryKey: computed(() => getMoviesIdWatchingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .movies(toValue(params))
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.movies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMoviesIdWatchingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMoviesIdWatchingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .movies(toValue(params))
          .watching.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksQueryKey() {
  return ['networks', '/networks'] as const
}

export function getNetworksQueryOptions(options?: Parameters<typeof client.networks.get>[0]) {
  return {
    queryKey: getNetworksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNetworks<
  TData = Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
          ReturnType<typeof getNetworksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNetworksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.networks.get({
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

export function getOauthAuthorizeQueryKey(
  options: Parameters<typeof client.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function getOauthAuthorizeQueryOptions(
  options: Parameters<typeof client.oauth.authorize.get>[0],
) {
  return {
    queryKey: getOauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOauthAuthorize<
  TData = Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
          ReturnType<typeof getOauthAuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOauthAuthorizeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.oauth.authorize.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.revoke.post>[0]
            options?: Parameters<typeof client.oauth.revoke.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.people.updates.id>[0]>,
) {
  return ['people', '/people/updates/id/{start_date}', toValue(params)] as const
}

export function getPeopleUpdatesIdStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people.updates.id>[0]>,
  options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleUpdatesIdStartDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.people.updates
        .id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.people.updates.id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleUpdatesIdStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPeopleUpdatesIdStartDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.people.updates
          .id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleUpdatesStartDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people.updates>[0]>,
) {
  return ['people', '/people/updates/{start_date}', toValue(params)] as const
}

export function getPeopleUpdatesStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people.updates>[0]>,
  options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleUpdatesStartDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.people
        .updates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.people.updates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleUpdatesStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPeopleUpdatesStartDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.people
          .updates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>) {
  return ['people', '/people/{id}', toValue(params)] as const
}

export function getPeopleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePeopleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdListsTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0]>,
) {
  return [
    'people',
    '/people/{id}/lists/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getPeopleIdListsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdListsTypeSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .lists(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.people>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdListsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPeopleIdListsTypeSortQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .lists(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdMoviesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/movies', toValue(params)] as const
}

export function getPeopleIdMoviesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdMoviesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .movies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdMoviesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdMoviesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .movies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPeopleIdShowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
) {
  return ['people', '/people/{id}/shows', toValue(params)] as const
}

export function getPeopleIdShowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0],
) {
  return {
    queryKey: computed(() => getPeopleIdShowsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .people(toValue(params))
        .shows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.people>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPeopleIdShowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPeopleIdShowsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .people(toValue(params))
          .shows.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRecommendationsMoviesQueryKey(
  options?: Parameters<typeof client.recommendations.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/movies', keyArgs] as const
}

export function getRecommendationsMoviesQueryOptions(
  options?: Parameters<typeof client.recommendations.movies.get>[0],
) {
  return {
    queryKey: getRecommendationsMoviesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recommendations.movies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.movies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recommendations.movies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecommendationsMoviesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.movies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecommendationsMoviesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recommendations.movies.get({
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

export function getDeleteRecommendationsMoviesIdMutationKey() {
  return ['recommendations', '/recommendations/movies/{id}', 'DELETE'] as const
}

export function getDeleteRecommendationsMoviesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.recommendations.movies>[0]>) {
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
      const { data, error } = await client.recommendations
        .movies(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.recommendations.movies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getRecommendationsShowsQueryOptions(
  options?: Parameters<typeof client.recommendations.shows.get>[0],
) {
  return {
    queryKey: getRecommendationsShowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.recommendations.shows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.recommendations.shows.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.recommendations.shows.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecommendationsShowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recommendations.shows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecommendationsShowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.recommendations.shows.get({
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

export function getDeleteRecommendationsShowsIdMutationKey() {
  return ['recommendations', '/recommendations/shows/{id}', 'DELETE'] as const
}

export function getDeleteRecommendationsShowsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.recommendations.shows>[0]>) {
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
      const { data, error } = await client.recommendations
        .shows(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.recommendations.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.pause.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.pause.post>[0]
            options?: Parameters<typeof client.scrobble.pause.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.start.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.start.post>[0]
            options?: Parameters<typeof client.scrobble.start.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.scrobble.stop.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.scrobble.stop.post>[0]
            options?: Parameters<typeof client.scrobble.stop.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.search>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{id_type}/{id}', toValue(params), toValue(params2), keyArgs] as const
}

export function getSearchIdTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.search>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchIdTypeIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .search(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.search>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchIdTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSearchIdTypeIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .search(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{type}', toValue(params), keyArgs] as const
}

export function getSearchTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getSearchTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSearchType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.search>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSearchTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsAnticipatedQueryKey() {
  return ['shows', '/shows/anticipated'] as const
}

export function getShowsAnticipatedQueryOptions(
  options?: Parameters<typeof client.shows.anticipated.get>[0],
) {
  return {
    queryKey: getShowsAnticipatedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows.anticipated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shows.anticipated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shows.anticipated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsAnticipatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.anticipated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShowsAnticipatedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows.anticipated.get({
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

export function getShowsCollectedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.collected>[0]>,
) {
  return ['shows', '/shows/collected/{period}', toValue(params)] as const
}

export function getShowsCollectedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.collected>[0]>,
  options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsCollectedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows
        .collected(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows.collected>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsCollectedPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsCollectedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows
          .collected(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsPlayedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.played>[0]>,
) {
  return ['shows', '/shows/played/{period}', toValue(params)] as const
}

export function getShowsPlayedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.played>[0]>,
  options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsPlayedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows
        .played(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows.played>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsPlayedPeriodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsPlayedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows
          .played(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsPopularQueryKey() {
  return ['shows', '/shows/popular'] as const
}

export function getShowsPopularQueryOptions(
  options?: Parameters<typeof client.shows.popular.get>[0],
) {
  return {
    queryKey: getShowsPopularQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows.popular.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShowsPopular<
  TData = Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
          ReturnType<typeof getShowsPopularQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.popular.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShowsPopularQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows.popular.get({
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

export function getShowsRecommendedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.recommended>[0]>,
) {
  return ['shows', '/shows/recommended/{period}', toValue(params)] as const
}

export function getShowsRecommendedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.recommended>[0]>,
  options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsRecommendedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows
        .recommended(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows.recommended>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsRecommendedPeriodQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsRecommendedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows
          .recommended(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsTrendingQueryKey() {
  return ['shows', '/shows/trending'] as const
}

export function getShowsTrendingQueryOptions(
  options?: Parameters<typeof client.shows.trending.get>[0],
) {
  return {
    queryKey: getShowsTrendingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows.trending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShowsTrending<
  TData = Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
          ReturnType<typeof getShowsTrendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shows.trending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShowsTrendingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows.trending.get({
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

export function getShowsUpdatesIdStartDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.updates.id>[0]>,
) {
  return ['shows', '/shows/updates/id/{start_date}', toValue(params)] as const
}

export function getShowsUpdatesIdStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.updates.id>[0]>,
  options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsUpdatesIdStartDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows.updates
        .id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows.updates.id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsUpdatesIdStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsUpdatesIdStartDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows.updates
          .id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsUpdatesStartDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.updates>[0]>,
) {
  return ['shows', '/shows/updates/{start_date}', toValue(params)] as const
}

export function getShowsUpdatesStartDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.updates>[0]>,
  options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsUpdatesStartDateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows
        .updates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows.updates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsUpdatesStartDateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsUpdatesStartDateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows
          .updates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsWatchedPeriodQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.watched>[0]>,
) {
  return ['shows', '/shows/watched/{period}', toValue(params)] as const
}

export function getShowsWatchedPeriodQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows.watched>[0]>,
  options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsWatchedPeriodQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shows
        .watched(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows.watched>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsWatchedPeriodQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsWatchedPeriodQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shows
          .watched(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>) {
  return ['shows', '/shows/{id}', toValue(params)] as const
}

export function getShowsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShowsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdAliasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/aliases', toValue(params)] as const
}

export function getShowsIdAliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdAliasesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdAliasesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdCertificationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/certifications', toValue(params)] as const
}

export function getShowsIdCertificationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdCertificationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .certifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdCertificationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdCertificationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .certifications.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdCommentsSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['comments']>[0]>,
) {
  return ['shows', '/shows/{id}/comments/{sort}', toValue(params), toValue(params2)] as const
}

export function getShowsIdCommentsSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['comments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdCommentsSortQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .comments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['comments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdCommentsSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdCommentsSortQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .comments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdLastEpisodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/last_episode', toValue(params)] as const
}

export function getShowsIdLastEpisodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdLastEpisodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .last_episode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdLastEpisodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdLastEpisodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .last_episode.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdListsTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0]>,
) {
  return [
    'shows',
    '/shows/{id}/lists/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdListsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdListsTypeSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .lists(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['lists']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdListsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdListsTypeSortQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .lists(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdNextEpisodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/next_episode', toValue(params)] as const
}

export function getShowsIdNextEpisodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdNextEpisodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .next_episode.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdNextEpisodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdNextEpisodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .next_episode.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdPeopleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/people', toValue(params)] as const
}

export function getShowsIdPeopleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdPeopleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdPeopleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdPeopleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .people.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdProgressCollectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/progress/collection', toValue(params), keyArgs] as const
}

export function getShowsIdProgressCollectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdProgressCollectionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .progress.collection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdProgressCollectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdProgressCollectionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .progress.collection.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdProgressWatchedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/progress/watched', toValue(params), keyArgs] as const
}

export function getShowsIdProgressWatchedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdProgressWatchedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .progress.watched.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdProgressWatchedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdProgressWatchedQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .progress.watched.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>) {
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
      const { data, error } = await client
        .shows(toValue(params))
        .progress.watched.reset.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>) {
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
        .shows(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getShowsIdRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/ratings', toValue(params)] as const
}

export function getShowsIdRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdRatingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdRatingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdRatingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdRelatedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/related', toValue(params)] as const
}

export function getShowsIdRelatedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdRelatedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdRelatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdRelatedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .related.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/seasons', toValue(params)] as const
}

export function getShowsIdSeasonsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdSeasonsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdSeasonsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'shows',
    '/shows/{id}/seasons/{season}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getShowsIdSeasonsSeasonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsSeasonQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdSeasonsSeasonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdSeasonsSeasonQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonCommentsSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/comments/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonCommentsSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsSeasonCommentsSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .comments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getShowsIdSeasonsSeasonCommentsSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonCommentsSortQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .comments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
    >[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/comments/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .comments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .comments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
      >
    >[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/lists/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
      >
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
      >
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .lists(toValue(params4))(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
      >
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .lists(toValue(params4))(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/people',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['people']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodePeopleQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .people.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/ratings',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['ratings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeRatingsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/stats',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeStatsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
    >[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/translations/{language}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .translations(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['translations']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .translations(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/episodes/{episode}/watching',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
    >['watching']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .episodes(toValue(params3))
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonEpisodesEpisodeWatchingQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .episodes(toValue(params3))
          .watching.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonListsTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/lists/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getShowsIdSeasonsSeasonListsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonListsTypeSortQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .lists(toValue(params3))(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonListsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonListsTypeSortQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .lists(toValue(params3))(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonPeopleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/people',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShowsIdSeasonsSeasonPeopleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsSeasonPeopleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .people.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdSeasonsSeasonPeopleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdSeasonsSeasonPeopleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .people.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonRatingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/ratings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShowsIdSeasonsSeasonRatingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsSeasonRatingsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdSeasonsSeasonRatingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdSeasonsSeasonRatingsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .ratings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
) {
  return ['shows', '/shows/{id}/seasons/{season}/stats', toValue(params), toValue(params2)] as const
}

export function getShowsIdSeasonsSeasonStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsSeasonStatsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdSeasonsSeasonStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdSeasonsSeasonStatsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonTranslationsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0]
  >,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/translations/{language}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShowsIdSeasonsSeasonTranslationsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getShowsIdSeasonsSeasonTranslationsLanguageQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .translations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getShowsIdSeasonsSeasonTranslationsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getShowsIdSeasonsSeasonTranslationsLanguageQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .translations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdSeasonsSeasonWatchingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
) {
  return [
    'shows',
    '/shows/{id}/seasons/{season}/watching',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShowsIdSeasonsSeasonWatchingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getShowsIdSeasonsSeasonWatchingQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .seasons(toValue(params2))
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['seasons']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdSeasonsSeasonWatchingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdSeasonsSeasonWatchingQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .seasons(toValue(params2))
          .watching.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/stats', toValue(params)] as const
}

export function getShowsIdStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdStatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdStatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdStudiosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/studios', toValue(params)] as const
}

export function getShowsIdStudiosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdStudiosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .studios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdStudiosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdStudiosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .studios.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdTranslationsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['translations']>[0]>,
) {
  return [
    'shows',
    '/shows/{id}/translations/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShowsIdTranslationsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['translations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdTranslationsLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .translations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shows>['translations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdTranslationsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getShowsIdTranslationsLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .translations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShowsIdWatchingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
) {
  return ['shows', '/shows/{id}/watching', toValue(params)] as const
}

export function getShowsIdWatchingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0],
) {
  return {
    queryKey: computed(() => getShowsIdWatchingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .shows(toValue(params))
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.shows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShowsIdWatchingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShowsIdWatchingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .shows(toValue(params))
          .watching.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.collection.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.collection.post>[0]
            options?: Parameters<typeof client.sync.collection.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.collection>[0]>,
) {
  return ['sync', '/sync/collection/{type}', toValue(params)] as const
}

export function getSyncCollectionTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.collection>[0]>,
  options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncCollectionTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .collection(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.collection>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncCollectionTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSyncCollectionTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .collection(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.history.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.history.post>[0]
            options?: Parameters<typeof client.sync.history.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.history>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/history/{type}/{id}', toValue(params), toValue(params2), keyArgs] as const
}

export function getSyncHistoryTypeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.history>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncHistoryTypeIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .history(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.history>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncHistoryTypeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSyncHistoryTypeIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .history(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSyncLastActivitiesQueryKey() {
  return ['sync', '/sync/last_activities'] as const
}

export function getSyncLastActivitiesQueryOptions(
  options?: Parameters<typeof client.sync.last_activities.get>[0],
) {
  return {
    queryKey: getSyncLastActivitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync.last_activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sync.last_activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sync.last_activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncLastActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.last_activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSyncLastActivitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync.last_activities.get({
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

export function getDeleteSyncPlaybackIdMutationKey() {
  return ['sync', '/sync/playback/{id}', 'DELETE'] as const
}

export function getDeleteSyncPlaybackIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sync.playback>[0]>) {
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
      const { data, error } = await client.sync.playback(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.playback>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.playback>[0]>,
  options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/playback/{type}', toValue(params), keyArgs] as const
}

export function getSyncPlaybackTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.playback>[0]>,
  options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncPlaybackTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .playback(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.playback>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncPlaybackTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSyncPlaybackTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .playback(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.ratings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.ratings.post>[0]
            options?: Parameters<typeof client.sync.ratings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.ratings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.ratings>>[0]>,
) {
  return ['sync', '/sync/ratings/{type}/{rating}', toValue(params), toValue(params2)] as const
}

export function getSyncRatingsTypeRatingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.ratings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.ratings>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncRatingsTypeRatingQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .ratings(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.ratings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.ratings>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncRatingsTypeRatingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSyncRatingsTypeRatingQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .ratings(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.recommendations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.recommendations>>[0]>,
) {
  return ['sync', '/sync/recommendations/{type}/{sort}', toValue(params), toValue(params2)] as const
}

export function getSyncRecommendationsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.recommendations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.recommendations>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncRecommendationsTypeSortQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .recommendations(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.recommendations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.recommendations>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncRecommendationsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSyncRecommendationsTypeSortQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .recommendations(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSyncWatchedTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.watched>[0]>,
) {
  return ['sync', '/sync/watched/{type}', toValue(params)] as const
}

export function getSyncWatchedTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.watched>[0]>,
  options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncWatchedTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .watched(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.watched>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncWatchedTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSyncWatchedTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .watched(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sync.watchlist.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sync.watchlist.post>[0]
            options?: Parameters<typeof client.sync.watchlist.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.watchlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.watchlist>>[0]>,
) {
  return ['sync', '/sync/watchlist/{type}/{sort}', toValue(params), toValue(params2)] as const
}

export function getSyncWatchlistTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sync.watchlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.watchlist>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSyncWatchlistTypeSortQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sync
        .watchlist(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.sync.watchlist>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.sync.watchlist>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSyncWatchlistTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSyncWatchlistTypeSortQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sync
          .watchlist(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersHiddenSectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>,
  options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/hidden/{section}', toValue(params), keyArgs] as const
}

export function getUsersHiddenSectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>,
  options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersHiddenSectionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users
        .hidden(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersHiddenSectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersHiddenSectionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users
          .hidden(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>) {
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
      const { data, error } = await client.users.hidden(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>) {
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
      const { data, error } = await client.users.hidden(toValue(params)).remove.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.hidden>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersRequestsQueryOptions(
  options?: Parameters<typeof client.users.requests.get>[0],
) {
  return {
    queryKey: getUsersRequestsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersRequests<
  TData = Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersRequestsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.requests.get({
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

export function getUsersRequestsFollowingQueryKey() {
  return ['users', '/users/requests/following'] as const
}

export function getUsersRequestsFollowingQueryOptions(
  options?: Parameters<typeof client.users.requests.following.get>[0],
) {
  return {
    queryKey: getUsersRequestsFollowingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.requests.following.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.requests.following.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.users.requests.following.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersRequestsFollowingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.requests.following.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersRequestsFollowingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.requests.following.get({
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

export function getPostUsersRequestsIdMutationKey() {
  return ['users', '/users/requests/{id}', 'POST'] as const
}

export function getPostUsersRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users.requests>[0]>) {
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
      const { data, error } = await client.users.requests(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users.requests>[0]>) {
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
      const { data, error } = await client.users.requests(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.requests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.saved_filters>[0]>,
) {
  return ['users', '/users/saved_filters/{section}', toValue(params)] as const
}

export function getUsersSavedFiltersSectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users.saved_filters>[0]>,
  options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersSavedFiltersSectionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users
        .saved_filters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users.saved_filters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersSavedFiltersSectionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersSavedFiltersSectionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users
          .saved_filters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersSettingsQueryKey() {
  return ['users', '/users/settings'] as const
}

export function getUsersSettingsQueryOptions(
  options?: Parameters<typeof client.users.settings.get>[0],
) {
  return {
    queryKey: getUsersSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersSettings<
  TData = Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.settings.get({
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

export function getUsersIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
  return ['users', '/users/{id}', toValue(params)] as const
}

export function getUsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdCollectionTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['collection']>[0]>,
) {
  return ['users', '/users/{id}/collection/{type}', toValue(params), toValue(params2)] as const
}

export function getUsersIdCollectionTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['collection']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdCollectionTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .collection(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['collection']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdCollectionTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdCollectionTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .collection(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdCommentsCommentTypeTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['comments']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id}/comments/{comment_type}/{type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getUsersIdCommentsCommentTypeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['comments']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUsersIdCommentsCommentTypeTypeQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .comments(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['comments']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['comments']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdCommentsCommentTypeTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUsersIdCommentsCommentTypeTypeQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .comments(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).follow.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).follow.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersIdFollowersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/followers', toValue(params)] as const
}

export function getUsersIdFollowersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdFollowersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .followers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdFollowersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdFollowersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .followers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdFollowingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/following', toValue(params)] as const
}

export function getUsersIdFollowingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdFollowingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .following.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdFollowingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdFollowingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .following.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdFriendsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/friends', toValue(params)] as const
}

export function getUsersIdFriendsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdFriendsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .friends.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdFriendsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdFriendsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .friends.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdHistoryTypeItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['history']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'users',
    '/users/{id}/history/{type}/{item_id}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getUsersIdHistoryTypeItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['history']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUsersIdHistoryTypeItemIdQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .history(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['history']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['history']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdHistoryTypeItemIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getUsersIdHistoryTypeItemIdQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .history(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdLikesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['likes']>[0]>,
) {
  return ['users', '/users/{id}/likes/{type}', toValue(params), toValue(params2)] as const
}

export function getUsersIdLikesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['likes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdLikesTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .likes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['likes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdLikesTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdLikesTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .likes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/lists', toValue(params)] as const
}

export function getUsersIdListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdListsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .lists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdListsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdListsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .lists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).lists.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersIdListsCollaborationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/lists/collaborations', toValue(params)] as const
}

export function getUsersIdListsCollaborationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdListsCollaborationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .lists.collaborations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdListsCollaborationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdListsCollaborationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .lists.collaborations.get({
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

export function getPostUsersIdListsReorderMutationKey() {
  return ['users', '/users/{id}/lists/reorder', 'POST'] as const
}

export function getPostUsersIdListsReorderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).lists.reorder.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
) {
  return ['users', '/users/{id}/lists/{list_id}', toValue(params), toValue(params2)] as const
}

export function getUsersIdListsListIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdListsListIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdListsListIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdListsListIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .lists(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0]
  >,
) {
  return [
    'users',
    '/users/{id}/lists/{list_id}/comments/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUsersIdListsListIdCommentsSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersIdListsListIdCommentsSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .comments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdListsListIdCommentsSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdListsListIdCommentsSortQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .lists(toValue(params2))
          .comments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .items.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
        .users(toValue(params))
        .lists(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
        .users(toValue(params))
        .lists(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0]
  >,
) {
  return [
    'users',
    '/users/{id}/lists/{list_id}/items/{type}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUsersIdListsListIdItemsTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersIdListsListIdItemsTypeQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .items(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdListsListIdItemsTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdListsListIdItemsTypeQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .lists(toValue(params2))
          .items(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .like.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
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
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .like.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
) {
  return ['users', '/users/{id}/lists/{list_id}/likes', toValue(params), toValue(params2)] as const
}

export function getUsersIdListsListIdLikesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdListsListIdLikesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .lists(toValue(params2))
        .likes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['lists']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdListsListIdLikesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdListsListIdLikesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .lists(toValue(params2))
          .likes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdRatingsTypeRatingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['ratings']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0]>,
) {
  return [
    'users',
    '/users/{id}/ratings/{type}/{rating}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUsersIdRatingsTypeRatingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['ratings']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersIdRatingsTypeRatingQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .ratings(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['ratings']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdRatingsTypeRatingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdRatingsTypeRatingQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .ratings(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdRecommendationsTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['recommendations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0]
  >,
) {
  return [
    'users',
    '/users/{id}/recommendations/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUsersIdRecommendationsTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['recommendations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersIdRecommendationsTypeSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .recommendations(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['recommendations']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdRecommendationsTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdRecommendationsTypeSortQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .recommendations(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/stats', toValue(params)] as const
}

export function getUsersIdStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdStatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdStatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdWatchedTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['watched']>[0]>,
) {
  return ['users', '/users/{id}/watched/{type}', toValue(params), toValue(params2)] as const
}

export function getUsersIdWatchedTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['watched']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdWatchedTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .watched(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['watched']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdWatchedTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdWatchedTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .watched(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdWatchingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
) {
  return ['users', '/users/{id}/watching', toValue(params)] as const
}

export function getUsersIdWatchingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0],
) {
  return {
    queryKey: computed(() => getUsersIdWatchingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .watching.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdWatchingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUsersIdWatchingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .watching.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersIdWatchlistTypeSortQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['watchlist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0]
  >,
) {
  return [
    'users',
    '/users/{id}/watchlist/{type}/{sort}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getUsersIdWatchlistTypeSortQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['watchlist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUsersIdWatchlistTypeSortQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .users(toValue(params))
        .watchlist(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.users>['watchlist']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUsersIdWatchlistTypeSortQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUsersIdWatchlistTypeSortQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .users(toValue(params))
          .watchlist(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
