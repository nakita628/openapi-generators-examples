import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetCalendarsAllDvdStartDateDaysKey(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
) {
  return ['calendars', '/calendars/all/dvd/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsAllDvdStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllDvdStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.dvd(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsAllDvdStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.dvd>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllDvdStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.dvd(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsAllMoviesStartDateDaysKey(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
) {
  return ['calendars', '/calendars/all/movies/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsAllMoviesStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllMoviesStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all
          .movies(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsAllMoviesStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.movies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllMoviesStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all
          .movies(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsAllShowsNewStartDateDaysKey(
  params: Parameters<typeof client.calendars.all.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows.new>>[0],
) {
  return ['calendars', '/calendars/all/shows/new/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsAllShowsNewStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllShowsNewStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.shows
          .new(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsAllShowsNewStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllShowsNewStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.shows
          .new(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsAllShowsPremieresStartDateDaysKey(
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

export function useGetCalendarsAllShowsPremieresStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllShowsPremieresStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.shows
          .premieres(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsAllShowsPremieresStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllShowsPremieresStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.shows
          .premieres(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsAllShowsStartDateDaysKey(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
) {
  return ['calendars', '/calendars/all/shows/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsAllShowsStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllShowsStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.shows(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsAllShowsStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.all.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.all.shows>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsAllShowsStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.all.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.all.shows(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsMyDvdStartDateDaysKey(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
) {
  return ['calendars', '/calendars/my/dvd/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsMyDvdStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyDvdStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.dvd(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsMyDvdStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.dvd>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.dvd>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyDvdStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.dvd>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.dvd(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsMyMoviesStartDateDaysKey(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
) {
  return ['calendars', '/calendars/my/movies/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsMyMoviesStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyMoviesStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.movies(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsMyMoviesStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.movies>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.movies>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyMoviesStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.movies>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.movies(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsMyShowsNewStartDateDaysKey(
  params: Parameters<typeof client.calendars.my.shows.new>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows.new>>[0],
) {
  return ['calendars', '/calendars/my/shows/new/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsMyShowsNewStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyShowsNewStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.shows
          .new(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsMyShowsNewStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyShowsNewStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.new>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.shows
          .new(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsMyShowsPremieresStartDateDaysKey(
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

export function useGetCalendarsMyShowsPremieresStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyShowsPremieresStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.shows
          .premieres(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsMyShowsPremieresStartDateDays<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyShowsPremieresStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows.premieres>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.shows
          .premieres(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCalendarsMyShowsStartDateDaysKey(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
) {
  return ['calendars', '/calendars/my/shows/{start_date}/{days}', params, params2] as const
}

export function useGetCalendarsMyShowsStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyShowsStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.shows(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCalendarsMyShowsStartDateDays<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.calendars.my.shows>[0],
  params2: Parameters<ReturnType<typeof client.calendars.my.shows>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCalendarsMyShowsStartDateDaysKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.calendars.my.shows>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.calendars.my.shows(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCertificationsTypeKey(params: Parameters<typeof client.certifications>[0]) {
  return ['certifications', '/certifications/{type}', params] as const
}

export function useGetCertificationsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.certifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificationsTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.certifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCertificationsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.certifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.certifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCertificationsTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.certifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.certifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCheckinKey() {
  return ['checkin', '/checkin', 'POST'] as const
}

export function usePostCheckin<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkin.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.checkin.post>[0]
      options?: Parameters<typeof client.checkin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checkin.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.checkin.post>[0]
        options?: Parameters<typeof client.checkin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.checkin.post>[0]
            options?: Parameters<typeof client.checkin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCheckinKey() {
  return ['checkin', '/checkin', 'DELETE'] as const
}

export function useDeleteCheckin<
  TError = Exclude<Awaited<ReturnType<typeof client.checkin.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkin.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.checkin.delete>[0]
      options?: Parameters<typeof client.checkin.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCheckinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checkin.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.checkin.delete>[0]
        options?: Parameters<typeof client.checkin.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.checkin.delete>[0]
            options?: Parameters<typeof client.checkin.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkin.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommentsKey() {
  return ['comments', '/comments', 'POST'] as const
}

export function usePostComments<
  TError = Exclude<Awaited<ReturnType<typeof client.comments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.comments.post>[0]
      options?: Parameters<typeof client.comments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.comments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.comments.post>[0]
        options?: Parameters<typeof client.comments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.comments.post>[0]
            options?: Parameters<typeof client.comments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommentsRecentCommentTypeTypeKey(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/recent/{comment_type}/{type}', params, params2, keyArgs] as const
}

export function useGetCommentsRecentCommentTypeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsRecentCommentTypeTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.recent(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsRecentCommentTypeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.recent>[0],
  params2: Parameters<ReturnType<typeof client.comments.recent>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.recent>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsRecentCommentTypeTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.recent>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.recent(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommentsTrendingCommentTypeTypeKey(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/trending/{comment_type}/{type}', params, params2, keyArgs] as const
}

export function useGetCommentsTrendingCommentTypeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsTrendingCommentTypeTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.trending(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsTrendingCommentTypeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.trending>[0],
  params2: Parameters<ReturnType<typeof client.comments.trending>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.trending>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsTrendingCommentTypeTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.trending>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.trending(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommentsUpdatesCommentTypeTypeKey(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['comments', '/comments/updates/{comment_type}/{type}', params, params2, keyArgs] as const
}

export function useGetCommentsUpdatesCommentTypeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsUpdatesCommentTypeTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.updates(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsUpdatesCommentTypeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments.updates>[0],
  params2: Parameters<ReturnType<typeof client.comments.updates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.comments.updates>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsUpdatesCommentTypeTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.comments.updates>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments.updates(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommentsIdKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}', params] as const
}

export function useGetCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCommentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCommentsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCommentsIdKey() {
  return ['comments', '/comments/{id}', 'PUT'] as const
}

export function usePutCommentsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.comments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCommentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.comments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.comments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommentsIdKey() {
  return ['comments', '/comments/{id}', 'DELETE'] as const
}

export function useDeleteCommentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.comments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommentsIdItemKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}/item', params] as const
}

export function useGetCommentsIdItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsIdItemKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).item.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsIdItem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['item']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsIdItemKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['item']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).item.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommentsIdLikeKey() {
  return ['comments', '/comments/{id}/like', 'POST'] as const
}

export function usePostCommentsIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['like']['post']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['like']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsIdLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['like']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['like']['post']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['like']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.comments>['like']['post']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['like']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).like.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCommentsIdLikeKey() {
  return ['comments', '/comments/{id}/like', 'DELETE'] as const
}

export function useDeleteCommentsIdLike<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommentsIdLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['like']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['like']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).like.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommentsIdLikesKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}/likes', params] as const
}

export function useGetCommentsIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsIdLikesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsIdLikesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCommentsIdRepliesKey(params: Parameters<typeof client.comments>[0]) {
  return ['comments', '/comments/{id}/replies', params] as const
}

export function useGetCommentsIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsIdRepliesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommentsIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.comments>['replies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommentsIdRepliesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.comments(params).replies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommentsIdRepliesKey() {
  return ['comments', '/comments/{id}/replies', 'POST'] as const
}

export function usePostCommentsIdReplies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.comments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.comments>['replies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['replies']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommentsIdRepliesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.comments>['replies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.comments>['replies']['post']>[0]
        options?: Parameters<ReturnType<typeof client.comments>['replies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.comments>['replies']['post']>[0]
            options?: Parameters<ReturnType<typeof client.comments>['replies']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.comments(params).replies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCountriesTypeKey(params: Parameters<typeof client.countries>[0]) {
  return ['countries', '/countries/{type}', params] as const
}

export function useGetCountriesType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.countries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.countries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCountriesTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.countries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCountriesType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.countries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.countries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCountriesTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.countries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.countries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenresTypeKey(params: Parameters<typeof client.genres>[0]) {
  return ['genres', '/genres/{type}', params] as const
}

export function useGetGenresType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGenresTypeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genres(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenresType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.genres>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.genres>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGenresTypeKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.genres>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.genres(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLanguagesTypeKey(params: Parameters<typeof client.languages>[0]) {
  return ['languages', '/languages/{type}', params] as const
}

export function useGetLanguagesType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.languages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.languages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLanguagesTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.languages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLanguagesType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.languages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.languages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLanguagesTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.languages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.languages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsPopularKey() {
  return ['lists', '/lists/popular'] as const
}

export function useGetListsPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lists.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsPopularKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lists.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsPopularKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lists.popular.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsTrendingKey() {
  return ['lists', '/lists/trending'] as const
}

export function useGetListsTrending<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lists.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsTrendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsTrending<
  TError = Exclude<Awaited<ReturnType<typeof client.lists.trending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.lists.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsTrendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.lists.trending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsIdKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{id}', params] as const
}

export function useGetListsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.lists>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsIdCommentsSortKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
) {
  return ['lists', '/lists/{id}/comments/{sort}', params, params2] as const
}

export function useGetListsIdCommentsSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdCommentsSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).comments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsIdCommentsSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdCommentsSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).comments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsIdItemsTypeKey(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
) {
  return ['lists', '/lists/{id}/items/{type}', params, params2] as const
}

export function useGetListsIdItemsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdItemsTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).items(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsIdItemsType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  params2: Parameters<ReturnType<typeof client.lists>['items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.lists>['items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetListsIdItemsTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.lists>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).items(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetListsIdLikesKey(params: Parameters<typeof client.lists>[0]) {
  return ['lists', '/lists/{id}/likes', params] as const
}

export function useGetListsIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsIdLikesKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetListsIdLikes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.lists>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.lists>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetListsIdLikesKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.lists>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.lists(params).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesAnticipatedKey() {
  return ['movies', '/movies/anticipated'] as const
}

export function useGetMoviesAnticipated<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.anticipated.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.anticipated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesAnticipatedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.anticipated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesAnticipated<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.anticipated.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.anticipated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesAnticipatedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.movies.anticipated.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.anticipated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesBoxofficeKey() {
  return ['movies', '/movies/boxoffice'] as const
}

export function useGetMoviesBoxoffice<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.boxoffice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesBoxofficeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.boxoffice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesBoxoffice<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.boxoffice.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.boxoffice.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesBoxofficeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.movies.boxoffice.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.boxoffice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesCollectedPeriodKey(
  params: Parameters<typeof client.movies.collected>[0],
) {
  return ['movies', '/movies/collected/{period}', params] as const
}

export function useGetMoviesCollectedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.collected>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesCollectedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.collected(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesCollectedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.collected>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.collected>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesCollectedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.collected(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesPlayedPeriodKey(params: Parameters<typeof client.movies.played>[0]) {
  return ['movies', '/movies/played/{period}', params] as const
}

export function useGetMoviesPlayedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.played>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesPlayedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.played(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesPlayedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.played>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.played>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesPlayedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.played>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.played(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesPopularKey() {
  return ['movies', '/movies/popular'] as const
}

export function useGetMoviesPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesPopularKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesPopularKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.movies.popular.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesRecommendedPeriodKey(
  params: Parameters<typeof client.movies.recommended>[0],
) {
  return ['movies', '/movies/recommended/{period}', params] as const
}

export function useGetMoviesRecommendedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.recommended>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesRecommendedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.recommended(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesRecommendedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.recommended>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.recommended>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesRecommendedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.recommended(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesTrendingKey() {
  return ['movies', '/movies/trending'] as const
}

export function useGetMoviesTrending<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesTrendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesTrending<
  TError = Exclude<Awaited<ReturnType<typeof client.movies.trending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.movies.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesTrendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.movies.trending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesUpdatesIdStartDateKey(
  params: Parameters<typeof client.movies.updates.id>[0],
) {
  return ['movies', '/movies/updates/id/{start_date}', params] as const
}

export function useGetMoviesUpdatesIdStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesUpdatesIdStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.updates.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesUpdatesIdStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.updates.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesUpdatesIdStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.updates.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesUpdatesStartDateKey(
  params: Parameters<typeof client.movies.updates>[0],
) {
  return ['movies', '/movies/updates/{start_date}', params] as const
}

export function useGetMoviesUpdatesStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesUpdatesStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesUpdatesStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesUpdatesStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesWatchedPeriodKey(params: Parameters<typeof client.movies.watched>[0]) {
  return ['movies', '/movies/watched/{period}', params] as const
}

export function useGetMoviesWatchedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.watched>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesWatchedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.watched(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesWatchedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies.watched>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies.watched>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesWatchedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies.watched(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}', params] as const
}

export function useGetMoviesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMoviesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdAliasesKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/aliases', params] as const
}

export function useGetMoviesIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdCommentsSortKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
) {
  return ['movies', '/movies/{id}/comments/{sort}', params, params2] as const
}

export function useGetMoviesIdCommentsSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdCommentsSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).comments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdCommentsSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdCommentsSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).comments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdListsTypeSortKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.movies>['lists']>>[0],
) {
  return ['movies', '/movies/{id}/lists/{type}/{sort}', params, params2, params3] as const
}

export function useGetMoviesIdListsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdListsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .movies(params)
          .lists(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdListsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdListsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.movies>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .movies(params)
          .lists(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdPeopleKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/people', params] as const
}

export function useGetMoviesIdPeople<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdPeopleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdPeople<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['people']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdPeopleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdRatingsKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/ratings', params] as const
}

export function useGetMoviesIdRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdRatingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdRatingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdRelatedKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/related', params] as const
}

export function useGetMoviesIdRelated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdRelatedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdRelated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['related']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdRelatedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdReleasesCountryKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
) {
  return ['movies', '/movies/{id}/releases/{country}', params, params2] as const
}

export function useGetMoviesIdReleasesCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdReleasesCountryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).releases(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdReleasesCountry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['releases']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdReleasesCountryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['releases']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).releases(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdStatsKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/stats', params] as const
}

export function useGetMoviesIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdStatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdStatsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdStudiosKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/studios', params] as const
}

export function useGetMoviesIdStudios<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdStudiosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdStudios<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['studios']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdStudiosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdTranslationsLanguageKey(
  params: Parameters<typeof client.movies>[0],
  params2: Parameters<ReturnType<typeof client.movies>['translations']>[0],
) {
  return ['movies', '/movies/{id}/translations/{language}', params, params2] as const
}

export function useGetMoviesIdTranslationsLanguage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdTranslationsLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).translations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdTranslationsLanguage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdTranslationsLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.movies>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).translations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMoviesIdWatchingKey(params: Parameters<typeof client.movies>[0]) {
  return ['movies', '/movies/{id}/watching', params] as const
}

export function useGetMoviesIdWatching<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdWatchingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMoviesIdWatching<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.movies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.movies>['watching']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMoviesIdWatchingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.movies>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.movies(params).watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksKey() {
  return ['networks', '/networks'] as const
}

export function useGetNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNetworksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNetworksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.networks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauthAuthorizeKey(options: Parameters<typeof client.oauth.authorize.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth', '/oauth/authorize', keyArgs] as const
}

export function useGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauthAuthorize<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.authorize.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.oauth.authorize.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauthAuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.oauth.authorize.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth.authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauthDeviceCodeKey() {
  return ['oauth', '/oauth/device/code', 'POST'] as const
}

export function usePostOauthDeviceCode<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.code.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.device.code.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.device.code.post>[0]
      options?: Parameters<typeof client.oauth.device.code.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthDeviceCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.device.code.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.device.code.post>[0]
        options?: Parameters<typeof client.oauth.device.code.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.device.code.post>[0]
            options?: Parameters<typeof client.oauth.device.code.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.device.code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthDeviceTokenKey() {
  return ['oauth', '/oauth/device/token', 'POST'] as const
}

export function usePostOauthDeviceToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.device.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.device.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.device.token.post>[0]
      options?: Parameters<typeof client.oauth.device.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthDeviceTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.device.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.device.token.post>[0]
        options?: Parameters<typeof client.oauth.device.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.device.token.post>[0]
            options?: Parameters<typeof client.oauth.device.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.device.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthRevokeKey() {
  return ['oauth', '/oauth/revoke', 'POST'] as const
}

export function usePostOauthRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.revoke.post>[0]
      options?: Parameters<typeof client.oauth.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.revoke.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.revoke.post>[0]
        options?: Parameters<typeof client.oauth.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.revoke.post>[0]
            options?: Parameters<typeof client.oauth.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauthTokenKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function usePostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.oauth.token.post>[0]
        options?: Parameters<typeof client.oauth.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.oauth.token.post>[0]
            options?: Parameters<typeof client.oauth.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPeopleUpdatesIdStartDateKey(
  params: Parameters<typeof client.people.updates.id>[0],
) {
  return ['people', '/people/updates/id/{start_date}', params] as const
}

export function useGetPeopleUpdatesIdStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleUpdatesIdStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people.updates.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeopleUpdatesIdStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people.updates.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleUpdatesIdStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people.updates.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPeopleUpdatesStartDateKey(
  params: Parameters<typeof client.people.updates>[0],
) {
  return ['people', '/people/updates/{start_date}', params] as const
}

export function useGetPeopleUpdatesStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleUpdatesStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people.updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeopleUpdatesStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people.updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people.updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleUpdatesStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people.updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPeopleIdKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}', params] as const
}

export function useGetPeopleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPeopleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeopleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.people>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPeopleIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPeopleIdListsTypeSortKey(
  params: Parameters<typeof client.people>[0],
  params2: Parameters<ReturnType<typeof client.people>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.people>['lists']>>[0],
) {
  return ['people', '/people/{id}/lists/{type}/{sort}', params, params2, params3] as const
}

export function useGetPeopleIdListsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleIdListsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .people(params)
          .lists(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeopleIdListsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleIdListsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.people>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .people(params)
          .lists(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPeopleIdMoviesKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/movies', params] as const
}

export function useGetPeopleIdMovies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleIdMoviesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people(params).movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeopleIdMovies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people>['movies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleIdMoviesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['movies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people(params).movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPeopleIdShowsKey(params: Parameters<typeof client.people>[0]) {
  return ['people', '/people/{id}/shows', params] as const
}

export function useGetPeopleIdShows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleIdShowsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people(params).shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeopleIdShows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.people>['shows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeopleIdShowsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.people>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.people(params).shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecommendationsMoviesKey(
  options?: Parameters<typeof client.recommendations.movies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/movies', keyArgs] as const
}

export function useGetRecommendationsMovies<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.movies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recommendations.movies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recommendations.movies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecommendationsMoviesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recommendations.movies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recommendations.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecommendationsMovies<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.movies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recommendations.movies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recommendations.movies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecommendationsMoviesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recommendations.movies.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recommendations.movies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRecommendationsMoviesIdKey() {
  return ['recommendations', '/recommendations/movies/{id}', 'DELETE'] as const
}

export function useDeleteRecommendationsMoviesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recommendations.movies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecommendationsMoviesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recommendations.movies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.recommendations.movies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recommendations
          .movies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecommendationsShowsKey(
  options?: Parameters<typeof client.recommendations.shows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recommendations', '/recommendations/shows', keyArgs] as const
}

export function useGetRecommendationsShows<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.shows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recommendations.shows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recommendations.shows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecommendationsShowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recommendations.shows.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recommendations.shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecommendationsShows<
  TError = Exclude<Awaited<ReturnType<typeof client.recommendations.shows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.recommendations.shows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recommendations.shows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecommendationsShowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recommendations.shows.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recommendations.shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRecommendationsShowsIdKey() {
  return ['recommendations', '/recommendations/shows/{id}', 'DELETE'] as const
}

export function useDeleteRecommendationsShowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.recommendations.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRecommendationsShowsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.recommendations.shows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.recommendations.shows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.recommendations
          .shows(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScrobblePauseKey() {
  return ['scrobble', '/scrobble/pause', 'POST'] as const
}

export function usePostScrobblePause<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.pause.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrobble.pause.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrobble.pause.post>[0]
      options?: Parameters<typeof client.scrobble.pause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrobblePauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrobble.pause.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrobble.pause.post>[0]
        options?: Parameters<typeof client.scrobble.pause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrobble.pause.post>[0]
            options?: Parameters<typeof client.scrobble.pause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrobble.pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScrobbleStartKey() {
  return ['scrobble', '/scrobble/start', 'POST'] as const
}

export function usePostScrobbleStart<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrobble.start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrobble.start.post>[0]
      options?: Parameters<typeof client.scrobble.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrobbleStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrobble.start.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrobble.start.post>[0]
        options?: Parameters<typeof client.scrobble.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrobble.start.post>[0]
            options?: Parameters<typeof client.scrobble.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrobble.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScrobbleStopKey() {
  return ['scrobble', '/scrobble/stop', 'POST'] as const
}

export function usePostScrobbleStop<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrobble.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrobble.stop.post>[0]
      options?: Parameters<typeof client.scrobble.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrobbleStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrobble.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrobble.stop.post>[0]
        options?: Parameters<typeof client.scrobble.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrobble.stop.post>[0]
            options?: Parameters<typeof client.scrobble.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrobble.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchIdTypeIdKey(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{id_type}/{id}', params, params2, keyArgs] as const
}

export function useGetSearchIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchIdTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchIdTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  params2: Parameters<ReturnType<typeof client.search>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.search>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchIdTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.search>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchTypeKey(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{type}', params, keyArgs] as const
}

export function useGetSearchType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsAnticipatedKey() {
  return ['shows', '/shows/anticipated'] as const
}

export function useGetShowsAnticipated<
  TError = Exclude<Awaited<ReturnType<typeof client.shows.anticipated.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shows.anticipated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsAnticipatedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.anticipated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsAnticipated<
  TError = Exclude<Awaited<ReturnType<typeof client.shows.anticipated.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shows.anticipated.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsAnticipatedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shows.anticipated.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.anticipated.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsCollectedPeriodKey(
  params: Parameters<typeof client.shows.collected>[0],
) {
  return ['shows', '/shows/collected/{period}', params] as const
}

export function useGetShowsCollectedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.collected>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsCollectedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.collected(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsCollectedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.collected>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.collected>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsCollectedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.collected>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.collected(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsPlayedPeriodKey(params: Parameters<typeof client.shows.played>[0]) {
  return ['shows', '/shows/played/{period}', params] as const
}

export function useGetShowsPlayedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.played>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsPlayedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.played(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsPlayedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.played>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.played>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsPlayedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.played>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.played(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsPopularKey() {
  return ['shows', '/shows/popular'] as const
}

export function useGetShowsPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shows.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsPopularKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsPopular<
  TError = Exclude<Awaited<ReturnType<typeof client.shows.popular.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shows.popular.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsPopularKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shows.popular.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.popular.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsRecommendedPeriodKey(
  params: Parameters<typeof client.shows.recommended>[0],
) {
  return ['shows', '/shows/recommended/{period}', params] as const
}

export function useGetShowsRecommendedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.recommended>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsRecommendedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.recommended(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsRecommendedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.recommended>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.recommended>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsRecommendedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.recommended>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.recommended(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsTrendingKey() {
  return ['shows', '/shows/trending'] as const
}

export function useGetShowsTrending<
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shows.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsTrendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsTrending<
  TError = Exclude<Awaited<ReturnType<typeof client.shows.trending.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shows.trending.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsTrendingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shows.trending.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.trending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsUpdatesIdStartDateKey(
  params: Parameters<typeof client.shows.updates.id>[0],
) {
  return ['shows', '/shows/updates/id/{start_date}', params] as const
}

export function useGetShowsUpdatesIdStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsUpdatesIdStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.updates.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsUpdatesIdStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.updates.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsUpdatesIdStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.updates.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsUpdatesStartDateKey(params: Parameters<typeof client.shows.updates>[0]) {
  return ['shows', '/shows/updates/{start_date}', params] as const
}

export function useGetShowsUpdatesStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsUpdatesStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsUpdatesStartDate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.updates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.updates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsUpdatesStartDateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.updates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.updates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsWatchedPeriodKey(params: Parameters<typeof client.shows.watched>[0]) {
  return ['shows', '/shows/watched/{period}', params] as const
}

export function useGetShowsWatchedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.watched>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsWatchedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.watched(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsWatchedPeriod<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows.watched>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows.watched>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsWatchedPeriodKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows.watched(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}', params] as const
}

export function useGetShowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.shows>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdAliasesKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/aliases', params] as const
}

export function useGetShowsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['aliases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdAliasesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['aliases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).aliases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdCertificationsKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/certifications', params] as const
}

export function useGetShowsIdCertifications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdCertificationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).certifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdCertifications<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['certifications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdCertificationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['certifications']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).certifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdCommentsSortKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
) {
  return ['shows', '/shows/{id}/comments/{sort}', params, params2] as const
}

export function useGetShowsIdCommentsSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdCommentsSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).comments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdCommentsSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdCommentsSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['comments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).comments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdLastEpisodeKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/last_episode', params] as const
}

export function useGetShowsIdLastEpisode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdLastEpisodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).last_episode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdLastEpisode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['last_episode']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdLastEpisodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['last_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).last_episode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdListsTypeSortKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shows>['lists']>>[0],
) {
  return ['shows', '/shows/{id}/lists/{type}/{sort}', params, params2, params3] as const
}

export function useGetShowsIdListsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdListsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .lists(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdListsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdListsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['lists']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .lists(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdNextEpisodeKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/next_episode', params] as const
}

export function useGetShowsIdNextEpisode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdNextEpisodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).next_episode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdNextEpisode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['next_episode']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdNextEpisodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['next_episode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).next_episode.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdPeopleKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/people', params] as const
}

export function useGetShowsIdPeople<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdPeopleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdPeople<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['people']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdPeopleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['people']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdProgressCollectionKey(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/progress/collection', params, keyArgs] as const
}

export function useGetShowsIdProgressCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdProgressCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).progress.collection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdProgressCollection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['progress']['collection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdProgressCollectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['collection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).progress.collection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdProgressWatchedKey(
  params: Parameters<typeof client.shows>[0],
  options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/progress/watched', params, keyArgs] as const
}

export function useGetShowsIdProgressWatched<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdProgressWatchedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).progress.watched.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdProgressWatched<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['progress']['watched']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdProgressWatchedKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['progress']['watched']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).progress.watched.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShowsIdProgressWatchedResetKey() {
  return ['shows', '/shows/{id}/progress/watched/reset', 'POST'] as const
}

export function usePostShowsIdProgressWatchedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShowsIdProgressWatchedResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shows>['progress']['watched']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shows(params)
          .progress.watched.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShowsIdProgressWatchedResetKey() {
  return ['shows', '/shows/{id}/progress/watched/reset', 'DELETE'] as const
}

export function useDeleteShowsIdProgressWatchedReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShowsIdProgressWatchedResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.shows>['progress']['watched']['reset']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .shows(params)
          .progress.watched.reset.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShowsIdRatingsKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/ratings', params] as const
}

export function useGetShowsIdRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdRatingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['ratings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdRatingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['ratings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdRelatedKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/related', params] as const
}

export function useGetShowsIdRelated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdRelatedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdRelated<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['related']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdRelatedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['related']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).related.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/seasons', params] as const
}

export function useGetShowsIdSeasons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).seasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['seasons']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['seasons']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).seasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shows', '/shows/{id}/seasons/{season}', params, params2, keyArgs] as const
}

export function useGetShowsIdSeasonsSeason<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).seasons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeason<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).seasons(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonCommentsSortKey(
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

export function useGetShowsIdSeasonsSeasonCommentsSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonCommentsSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonCommentsSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonCommentsSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisode<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisode<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['comments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .comments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['comments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeCommentsSortKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['comments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .comments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .lists(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['lists']
        >
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSortKey(
            params,
            params2,
            params3,
            params4,
            params5,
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .lists(params4)(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodePeopleKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodePeople<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['people']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodePeopleKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodePeople<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['people']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodePeopleKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeRatingsKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodeRatings<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['ratings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeRatingsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodeRatings<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['ratings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeRatingsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeStatsKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodeStats<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeStatsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodeStats<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']>['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeStatsKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['translations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['translations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .translations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
        >['translations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguageKey(
            params,
            params2,
            params3,
            params4,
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
              ReturnType<
                ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
              >['translations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .translations(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonEpisodesEpisodeWatchingKey(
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

export function useGetShowsIdSeasonsSeasonEpisodesEpisodeWatching<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['watching']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeWatchingKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonEpisodesEpisodeWatching<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.shows>['seasons']>['episodes']
      >['watching']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonEpisodesEpisodeWatchingKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .episodes(params3)
          .watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonListsTypeSortKey(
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

export function useGetShowsIdSeasonsSeasonListsTypeSort<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonListsTypeSortKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .lists(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonListsTypeSort<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['lists']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonListsTypeSortKey(params, params2, params3, params4)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .lists(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonPeopleKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/people', params, params2] as const
}

export function useGetShowsIdSeasonsSeasonPeople<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonPeopleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonPeople<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonPeopleKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['people']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonRatingsKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/ratings', params, params2] as const
}

export function useGetShowsIdSeasonsSeasonRatings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonRatingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonRatings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonRatingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['ratings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .ratings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonStatsKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/stats', params, params2] as const
}

export function useGetShowsIdSeasonsSeasonStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonStatsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).seasons(params2).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonStatsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).seasons(params2).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonTranslationsLanguageKey(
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

export function useGetShowsIdSeasonsSeasonTranslationsLanguage<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonTranslationsLanguageKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .translations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonTranslationsLanguage<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['translations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonTranslationsLanguageKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .translations(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdSeasonsSeasonWatchingKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['seasons']>[0],
) {
  return ['shows', '/shows/{id}/seasons/{season}/watching', params, params2] as const
}

export function useGetShowsIdSeasonsSeasonWatching<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonWatchingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdSeasonsSeasonWatching<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdSeasonsSeasonWatchingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.shows>['seasons']>['watching']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .shows(params)
          .seasons(params2)
          .watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdStatsKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/stats', params] as const
}

export function useGetShowsIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsIdStatsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShowsIdStatsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdStudiosKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/studios', params] as const
}

export function useGetShowsIdStudios<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdStudiosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdStudios<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['studios']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdStudiosKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdTranslationsLanguageKey(
  params: Parameters<typeof client.shows>[0],
  params2: Parameters<ReturnType<typeof client.shows>['translations']>[0],
) {
  return ['shows', '/shows/{id}/translations/{language}', params, params2] as const
}

export function useGetShowsIdTranslationsLanguage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdTranslationsLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).translations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdTranslationsLanguage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdTranslationsLanguageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shows>['translations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).translations(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShowsIdWatchingKey(params: Parameters<typeof client.shows>[0]) {
  return ['shows', '/shows/{id}/watching', params] as const
}

export function useGetShowsIdWatching<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdWatchingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShowsIdWatching<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shows>['watching']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShowsIdWatchingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shows>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shows(params).watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncCollectionKey() {
  return ['sync', '/sync/collection', 'POST'] as const
}

export function usePostSyncCollection<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.collection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.collection.post>[0]
      options?: Parameters<typeof client.sync.collection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.collection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.collection.post>[0]
        options?: Parameters<typeof client.sync.collection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.collection.post>[0]
            options?: Parameters<typeof client.sync.collection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.collection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncCollectionRemoveKey() {
  return ['sync', '/sync/collection/remove', 'POST'] as const
}

export function usePostSyncCollectionRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.collection.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.collection.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.collection.remove.post>[0]
      options?: Parameters<typeof client.sync.collection.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncCollectionRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.collection.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.collection.remove.post>[0]
        options?: Parameters<typeof client.sync.collection.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.collection.remove.post>[0]
            options?: Parameters<typeof client.sync.collection.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.collection.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncCollectionTypeKey(params: Parameters<typeof client.sync.collection>[0]) {
  return ['sync', '/sync/collection/{type}', params] as const
}

export function useGetSyncCollectionType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.collection>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncCollectionTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncCollectionType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.collection>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sync.collection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncCollectionTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.collection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.collection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncHistoryKey() {
  return ['sync', '/sync/history', 'POST'] as const
}

export function usePostSyncHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.history.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.history.post>[0]
      options?: Parameters<typeof client.sync.history.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.history.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.history.post>[0]
        options?: Parameters<typeof client.sync.history.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.history.post>[0]
            options?: Parameters<typeof client.sync.history.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.history.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncHistoryRemoveKey() {
  return ['sync', '/sync/history/remove', 'POST'] as const
}

export function usePostSyncHistoryRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.history.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.history.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.history.remove.post>[0]
      options?: Parameters<typeof client.sync.history.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncHistoryRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.history.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.history.remove.post>[0]
        options?: Parameters<typeof client.sync.history.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.history.remove.post>[0]
            options?: Parameters<typeof client.sync.history.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.history.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncHistoryTypeIdKey(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/history/{type}/{id}', params, params2, keyArgs] as const
}

export function useGetSyncHistoryTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncHistoryTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.history(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncHistoryTypeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.history>[0],
  params2: Parameters<ReturnType<typeof client.sync.history>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.history>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncHistoryTypeIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.history>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.history(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSyncLastActivitiesKey() {
  return ['sync', '/sync/last_activities'] as const
}

export function useGetSyncLastActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.last_activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.last_activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sync.last_activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSyncLastActivitiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sync.last_activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.last_activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncLastActivities<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.last_activities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.last_activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sync.last_activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSyncLastActivitiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sync.last_activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.last_activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSyncPlaybackIdKey() {
  return ['sync', '/sync/playback/{id}', 'DELETE'] as const
}

export function useDeleteSyncPlaybackId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSyncPlaybackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.playback>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sync.playback>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.playback(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncPlaybackTypeKey(
  params: Parameters<typeof client.sync.playback>[0],
  options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/playback/{type}', params, keyArgs] as const
}

export function useGetSyncPlaybackType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncPlaybackTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.playback(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncPlaybackType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.playback>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sync.playback>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncPlaybackTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.playback>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.playback(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncRatingsKey() {
  return ['sync', '/sync/ratings', 'POST'] as const
}

export function usePostSyncRatings<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.ratings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.ratings.post>[0]
      options?: Parameters<typeof client.sync.ratings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncRatingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.ratings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.ratings.post>[0]
        options?: Parameters<typeof client.sync.ratings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.ratings.post>[0]
            options?: Parameters<typeof client.sync.ratings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.ratings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncRatingsRemoveKey() {
  return ['sync', '/sync/ratings/remove', 'POST'] as const
}

export function usePostSyncRatingsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.ratings.remove.post>[0]
      options?: Parameters<typeof client.sync.ratings.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncRatingsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.ratings.remove.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.ratings.remove.post>[0]
        options?: Parameters<typeof client.sync.ratings.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.ratings.remove.post>[0]
            options?: Parameters<typeof client.sync.ratings.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.ratings.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncRatingsTypeRatingKey(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
) {
  return ['sync', '/sync/ratings/{type}/{rating}', params, params2] as const
}

export function useGetSyncRatingsTypeRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncRatingsTypeRatingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.ratings(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncRatingsTypeRating<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.ratings>[0],
  params2: Parameters<ReturnType<typeof client.sync.ratings>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncRatingsTypeRatingKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.ratings>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.ratings(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncRecommendationsKey() {
  return ['sync', '/sync/recommendations', 'POST'] as const
}

export function usePostSyncRecommendations<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.recommendations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.recommendations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.recommendations.post>[0]
      options?: Parameters<typeof client.sync.recommendations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.recommendations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.recommendations.post>[0]
        options?: Parameters<typeof client.sync.recommendations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.recommendations.post>[0]
            options?: Parameters<typeof client.sync.recommendations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.recommendations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncRecommendationsRemoveKey() {
  return ['sync', '/sync/recommendations/remove', 'POST'] as const
}

export function usePostSyncRecommendationsRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.recommendations.remove.post>[0]
      options?: Parameters<typeof client.sync.recommendations.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncRecommendationsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.recommendations.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.recommendations.remove.post>[0]
        options?: Parameters<typeof client.sync.recommendations.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.recommendations.remove.post>[0]
            options?: Parameters<typeof client.sync.recommendations.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.recommendations.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncRecommendationsReorderKey() {
  return ['sync', '/sync/recommendations/reorder', 'POST'] as const
}

export function usePostSyncRecommendationsReorder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.recommendations.reorder.post>[0]
      options?: Parameters<typeof client.sync.recommendations.reorder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncRecommendationsReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.recommendations.reorder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.recommendations.reorder.post>[0]
        options?: Parameters<typeof client.sync.recommendations.reorder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.recommendations.reorder.post>[0]
            options?: Parameters<typeof client.sync.recommendations.reorder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.recommendations.reorder.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncRecommendationsTypeSortKey(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
) {
  return ['sync', '/sync/recommendations/{type}/{sort}', params, params2] as const
}

export function useGetSyncRecommendationsTypeSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncRecommendationsTypeSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync
          .recommendations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncRecommendationsTypeSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.recommendations>[0],
  params2: Parameters<ReturnType<typeof client.sync.recommendations>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncRecommendationsTypeSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.recommendations>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync
          .recommendations(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSyncWatchedTypeKey(params: Parameters<typeof client.sync.watched>[0]) {
  return ['sync', '/sync/watched/{type}', params] as const
}

export function useGetSyncWatchedType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watched>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncWatchedTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.watched(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncWatchedType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watched>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sync.watched>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncWatchedTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sync.watched>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.watched(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncWatchlistKey() {
  return ['sync', '/sync/watchlist', 'POST'] as const
}

export function usePostSyncWatchlist<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.watchlist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.watchlist.post>[0]
      options?: Parameters<typeof client.sync.watchlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncWatchlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.watchlist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.watchlist.post>[0]
        options?: Parameters<typeof client.sync.watchlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.watchlist.post>[0]
            options?: Parameters<typeof client.sync.watchlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.watchlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncWatchlistRemoveKey() {
  return ['sync', '/sync/watchlist/remove', 'POST'] as const
}

export function usePostSyncWatchlistRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.watchlist.remove.post>[0]
      options?: Parameters<typeof client.sync.watchlist.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncWatchlistRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.watchlist.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.watchlist.remove.post>[0]
        options?: Parameters<typeof client.sync.watchlist.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.watchlist.remove.post>[0]
            options?: Parameters<typeof client.sync.watchlist.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.watchlist.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncWatchlistReorderKey() {
  return ['sync', '/sync/watchlist/reorder', 'POST'] as const
}

export function usePostSyncWatchlistReorder<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.watchlist.reorder.post>[0]
      options?: Parameters<typeof client.sync.watchlist.reorder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncWatchlistReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.watchlist.reorder.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.watchlist.reorder.post>[0]
        options?: Parameters<typeof client.sync.watchlist.reorder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.watchlist.reorder.post>[0]
            options?: Parameters<typeof client.sync.watchlist.reorder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.watchlist.reorder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncWatchlistTypeSortKey(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
) {
  return ['sync', '/sync/watchlist/{type}/{sort}', params, params2] as const
}

export function useGetSyncWatchlistTypeSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncWatchlistTypeSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.watchlist(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncWatchlistTypeSort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.watchlist>[0],
  params2: Parameters<ReturnType<typeof client.sync.watchlist>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncWatchlistTypeSortKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync.watchlist>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.watchlist(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersHiddenSectionKey(
  params: Parameters<typeof client.users.hidden>[0],
  options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/hidden/{section}', params, keyArgs] as const
}

export function useGetUsersHiddenSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersHiddenSectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.hidden(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersHiddenSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.hidden>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersHiddenSectionKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.hidden(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersHiddenSectionKey() {
  return ['users', '/users/hidden/{section}', 'POST'] as const
}

export function usePostUsersHiddenSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.hidden>['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.hidden>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersHiddenSectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.hidden>['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.hidden>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users.hidden>['post']>[0]
            options?: Parameters<ReturnType<typeof client.users.hidden>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.hidden(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersHiddenSectionRemoveKey() {
  return ['users', '/users/hidden/{section}/remove', 'POST'] as const
}

export function usePostUsersHiddenSectionRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.hidden>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersHiddenSectionRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.hidden>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users.hidden>['remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.hidden(params).remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersRequestsKey() {
  return ['users', '/users/requests'] as const
}

export function useGetUsersRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersRequestsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersRequestsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersRequestsFollowingKey() {
  return ['users', '/users/requests/following'] as const
}

export function useGetUsersRequestsFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.following.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.requests.following.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.requests.following.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersRequestsFollowingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.users.requests.following.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.requests.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersRequestsFollowing<
  TError = Exclude<Awaited<ReturnType<typeof client.users.requests.following.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.requests.following.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.requests.following.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersRequestsFollowingKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.users.requests.following.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.requests.following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersRequestsIdKey() {
  return ['users', '/users/requests/{id}', 'POST'] as const
}

export function usePostUsersRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.requests>['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.requests>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.requests>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.requests>['post']>[0]
        options?: Parameters<ReturnType<typeof client.users.requests>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.requests>['post']>[0]
            options?: Parameters<ReturnType<typeof client.users.requests>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.requests(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersRequestsIdKey() {
  return ['users', '/users/requests/{id}', 'DELETE'] as const
}

export function useDeleteUsersRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.requests>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersRequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users.requests>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users.requests>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.requests(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersSavedFiltersSectionKey(
  params: Parameters<typeof client.users.saved_filters>[0],
) {
  return ['users', '/users/saved_filters/{section}', params] as const
}

export function useGetUsersSavedFiltersSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.saved_filters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersSavedFiltersSectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.saved_filters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersSavedFiltersSection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users.saved_filters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users.saved_filters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersSavedFiltersSectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users.saved_filters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.saved_filters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersSettingsKey() {
  return ['users', '/users/settings'] as const
}

export function useGetUsersSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.users.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}', params] as const
}

export function useGetUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdCollectionTypeKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
) {
  return ['users', '/users/{id}/collection/{type}', params, params2] as const
}

export function useGetUsersIdCollectionType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdCollectionTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).collection(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdCollectionType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['collection']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['collection']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdCollectionTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['collection']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).collection(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdCommentsCommentTypeTypeKey(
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

export function useGetUsersIdCommentsCommentTypeType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdCommentsCommentTypeTypeKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .comments(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdCommentsCommentTypeType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdCommentsCommentTypeTypeKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['comments']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .comments(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdFollowKey() {
  return ['users', '/users/{id}/follow', 'POST'] as const
}

export function usePostUsersIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['follow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['follow']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdFollowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['follow']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['follow']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['follow']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['follow']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['follow']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).follow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdFollowKey() {
  return ['users', '/users/{id}/follow', 'DELETE'] as const
}

export function useDeleteUsersIdFollow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdFollowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['follow']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['follow']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).follow.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdFollowersKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/followers', params] as const
}

export function useGetUsersIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdFollowersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdFollowers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['followers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdFollowersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['followers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).followers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdFollowingKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/following', params] as const
}

export function useGetUsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdFollowingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdFollowing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['following']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdFollowingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['following']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).following.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdFriendsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/friends', params] as const
}

export function useGetUsersIdFriends<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdFriendsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).friends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdFriends<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['friends']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdFriendsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['friends']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).friends.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdHistoryTypeItemIdKey(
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

export function useGetUsersIdHistoryTypeItemId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdHistoryTypeItemIdKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .history(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdHistoryTypeItemId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdHistoryTypeItemIdKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['history']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .history(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdLikesTypeKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
) {
  return ['users', '/users/{id}/likes/{type}', params, params2] as const
}

export function useGetUsersIdLikesType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdLikesTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).likes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdLikesType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['likes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['likes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdLikesTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['likes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).likes(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdListsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/lists', params] as const
}

export function useGetUsersIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdListsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['lists']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdListsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdListsKey() {
  return ['users', '/users/{id}/lists', 'POST'] as const
}

export function usePostUsersIdLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['lists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['lists']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['lists']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['lists']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).lists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdListsCollaborationsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/lists/collaborations', params] as const
}

export function useGetUsersIdListsCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsCollaborationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists.collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdListsCollaborations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['lists']['collaborations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsCollaborationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['collaborations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists.collaborations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdListsReorderKey() {
  return ['users', '/users/{id}/lists/reorder', 'POST'] as const
}

export function usePostUsersIdListsReorder<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdListsReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['lists']['reorder']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[0]
        options?: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[0]
            options?: Parameters<ReturnType<typeof client.users>['lists']['reorder']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).lists.reorder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdListsListIdKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}', params, params2] as const
}

export function useGetUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUsersIdListsListIdKey() {
  return ['users', '/users/{id}/lists/{list_id}', 'PUT'] as const
}

export function usePutUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUsersIdListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).lists(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdListsListIdKey() {
  return ['users', '/users/{id}/lists/{list_id}', 'DELETE'] as const
}

export function useDeleteUsersIdListsListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdListsListIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdListsListIdCommentsSortKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}/comments/{sort}', params, params2, params3] as const
}

export function useGetUsersIdListsListIdCommentsSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdCommentsSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdListsListIdCommentsSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdCommentsSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdListsListIdItemsKey() {
  return ['users', '/users/{id}/lists/{list_id}/items', 'POST'] as const
}

export function usePostUsersIdListsListIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdListsListIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersIdListsListIdItemsRemoveKey() {
  return ['users', '/users/{id}/lists/{list_id}/items/remove', 'POST'] as const
}

export function usePostUsersIdListsListIdItemsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdListsListIdItemsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .items.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersIdListsListIdItemsReorderKey() {
  return ['users', '/users/{id}/lists/{list_id}/items/reorder', 'POST'] as const
}

export function usePostUsersIdListsListIdItemsReorder<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdListsListIdItemsReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['items']['reorder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .items.reorder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdListsListIdItemsTypeKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['items']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}/items/{type}', params, params2, params3] as const
}

export function useGetUsersIdListsListIdItemsType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdItemsTypeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .items(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdListsListIdItemsType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdItemsTypeKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .items(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersIdListsListIdLikeKey() {
  return ['users', '/users/{id}/lists/{list_id}/like', 'POST'] as const
}

export function usePostUsersIdListsListIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersIdListsListIdLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['like']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .like.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUsersIdListsListIdLikeKey() {
  return ['users', '/users/{id}/lists/{list_id}/like', 'DELETE'] as const
}

export function useDeleteUsersIdListsListIdLike<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersIdListsListIdLikeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.users>['lists']>['like']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .users(params)
          .lists(params2)
          .like.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersIdListsListIdLikesKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['lists']>[0],
) {
  return ['users', '/users/{id}/lists/{list_id}/likes', params, params2] as const
}

export function useGetUsersIdListsListIdLikes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdLikesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists(params2).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdListsListIdLikes<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdListsListIdLikesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['lists']>['likes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).lists(params2).likes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdRatingsTypeRatingKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['ratings']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['ratings']>>[0],
) {
  return ['users', '/users/{id}/ratings/{type}/{rating}', params, params2, params3] as const
}

export function useGetUsersIdRatingsTypeRating<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdRatingsTypeRatingKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .ratings(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdRatingsTypeRating<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdRatingsTypeRatingKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['ratings']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .ratings(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdRecommendationsTypeSortKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['recommendations']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['recommendations']>>[0],
) {
  return ['users', '/users/{id}/recommendations/{type}/{sort}', params, params2, params3] as const
}

export function useGetUsersIdRecommendationsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdRecommendationsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .recommendations(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdRecommendationsTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdRecommendationsTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.users>['recommendations']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .recommendations(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdStatsKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/stats', params] as const
}

export function useGetUsersIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdStatsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['stats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersIdStatsKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdWatchedTypeKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
) {
  return ['users', '/users/{id}/watched/{type}', params, params2] as const
}

export function useGetUsersIdWatchedType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdWatchedTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).watched(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdWatchedType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watched']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.users>['watched']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdWatchedTypeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.users>['watched']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).watched(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdWatchingKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/watching', params] as const
}

export function useGetUsersIdWatching<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdWatchingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdWatching<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['watching']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdWatchingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['watching']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).watching.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersIdWatchlistTypeSortKey(
  params: Parameters<typeof client.users>[0],
  params2: Parameters<ReturnType<typeof client.users>['watchlist']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.users>['watchlist']>>[0],
) {
  return ['users', '/users/{id}/watchlist/{type}/{sort}', params, params2, params3] as const
}

export function useGetUsersIdWatchlistTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdWatchlistTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .watchlist(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersIdWatchlistTypeSort<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersIdWatchlistTypeSortKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.users>['watchlist']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .users(params)
          .watchlist(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
