import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1CinemaDetailSearchCinemaNameKey(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
) {
  return ['api', '/api/v1/cinema-detail/search/{cinema_name}', params] as const
}

export function useGetApiV1CinemaDetailSearchCinemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaDetailSearchCinemaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-detail']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CinemaDetailSearchCinemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaDetailSearchCinemaNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-detail']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CinemaScheduleSearchMovieTitleKey(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
) {
  return ['api', '/api/v1/cinema-schedule/search/{movie_title}', params] as const
}

export function useGetApiV1CinemaScheduleSearchMovieTitle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaScheduleSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-schedule']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CinemaScheduleSearchMovieTitle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaScheduleSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-schedule']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CinemaScheduleSearchallParamKey(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
) {
  return ['api', '/api/v1/cinema-schedule/searchall/{param}', params] as const
}

export function useGetApiV1CinemaScheduleSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaScheduleSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-schedule']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CinemaScheduleSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaScheduleSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-schedule']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CinemaSheduleShowtimeSearchMovieTitleKey(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
) {
  return ['api', '/api/v1/cinema-shedule-showtime/search/{movie_title}', params] as const
}

export function useGetApiV1CinemaSheduleShowtimeSearchMovieTitle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaSheduleShowtimeSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-shedule-showtime']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CinemaSheduleShowtimeSearchMovieTitle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaSheduleShowtimeSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-shedule-showtime']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CinemaSheduleShowtimeSearchallParamKey(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
) {
  return ['api', '/api/v1/cinema-shedule-showtime/searchall/{param}', params] as const
}

export function useGetApiV1CinemaSheduleShowtimeSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaSheduleShowtimeSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-shedule-showtime']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CinemaSheduleShowtimeSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaSheduleShowtimeSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['cinema-shedule-showtime']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CinemaSearchIdKey(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
) {
  return ['api', '/api/v1/cinema/search/{id}', params] as const
}

export function useGetApiV1CinemaSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.cinema.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaSearchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.cinema.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CinemaSearchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.cinema.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.cinema.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CinemaSearchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.cinema.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyCreditsSearchMovieTitleKey(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
) {
  return ['api', '/api/v1/company-credits/search/{movie_title}', params] as const
}

export function useGetApiV1CompanyCreditsSearchMovieTitle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyCreditsSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['company-credits']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyCreditsSearchMovieTitle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyCreditsSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['company-credits']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyCreditsSearchallParamKey(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
) {
  return ['api', '/api/v1/company-credits/searchall/{param}', params] as const
}

export function useGetApiV1CompanyCreditsSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyCreditsSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['company-credits']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyCreditsSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyCreditsSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['company-credits']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanySearchCompanyNameKey(
  params: Parameters<typeof client.api.v1.company.search>[0],
) {
  return ['api', '/api/v1/company/search/{company_name}', params] as const
}

export function useGetApiV1CompanySearchCompanyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanySearchCompanyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanySearchCompanyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.company.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanySearchCompanyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1FilmographyTypeSearchFilmographyDescriptionKey(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
) {
  return ['api', '/api/v1/filmography-type/search/{filmography_description}', params] as const
}

export function useGetApiV1FilmographyTypeSearchFilmographyDescription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FilmographyTypeSearchFilmographyDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['filmography-type']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FilmographyTypeSearchFilmographyDescription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['filmography-type']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FilmographyTypeSearchFilmographyDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['filmography-type']
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1FilmographySearchMovieTitleKey(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
) {
  return ['api', '/api/v1/filmography/search/{movie_title}', params] as const
}

export function useGetApiV1FilmographySearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FilmographySearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filmography.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FilmographySearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FilmographySearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filmography.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1FilmographySearchallParamKey(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
) {
  return ['api', '/api/v1/filmography/searchall/{param}', params] as const
}

export function useGetApiV1FilmographySearchallParam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FilmographySearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filmography.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1FilmographySearchallParam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filmography.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.filmography.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1FilmographySearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.filmography.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GenreTypeSearchGenreDescriptionKey(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
) {
  return ['api', '/api/v1/genre-type/search/{genre_description}', params] as const
}

export function useGetApiV1GenreTypeSearchGenreDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenreTypeSearchGenreDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['genre-type'].search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenreTypeSearchGenreDescription<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['genre-type']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenreTypeSearchGenreDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['genre-type'].search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GenreSearchMovieTitleKey(
  params: Parameters<typeof client.api.v1.genre.search>[0],
) {
  return ['api', '/api/v1/genre/search/{movie_title}', params] as const
}

export function useGetApiV1GenreSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.genre.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenreSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.genre.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenreSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.genre.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenreSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.genre.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GenreSearchallMovieGenreTypeKey(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
) {
  return ['api', '/api/v1/genre/searchall/{movie_genre_type}', params] as const
}

export function useGetApiV1GenreSearchallMovieGenreType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.genre.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenreSearchallMovieGenreTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.genre.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GenreSearchallMovieGenreType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.genre.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.genre.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GenreSearchallMovieGenreTypeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.genre.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1JobSearchJobTitleKey(
  params: Parameters<typeof client.api.v1.job.search>[0],
) {
  return ['api', '/api/v1/job/search/{job_title}', params] as const
}

export function useGetApiV1JobSearchJobTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.job.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1JobSearchJobTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.job.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1JobSearchJobTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.job.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1JobSearchJobTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.job.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1JobSearchallCompanyNameKey(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
) {
  return ['api', '/api/v1/job/searchall/{company_name}', params] as const
}

export function useGetApiV1JobSearchallCompanyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.job.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1JobSearchallCompanyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.job.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1JobSearchallCompanyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.job.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.job.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1JobSearchallCompanyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.job.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MediaSearchMovieTitleKey(
  params: Parameters<typeof client.api.v1.media.search>[0],
) {
  return ['api', '/api/v1/media/search/{movie_title}', params] as const
}

export function useGetApiV1MediaSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.media.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediaSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.media.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MediaSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.media.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediaSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.media.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MediaSearchallUserKey(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
) {
  return ['api', '/api/v1/media/searchall/{user}', params] as const
}

export function useGetApiV1MediaSearchallUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.media.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediaSearchallUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.media.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MediaSearchallUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.media.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.media.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediaSearchallUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.media.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MovieCastSearchMovieTitleKey(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
) {
  return ['api', '/api/v1/movie-cast/search/{movie_title}', params] as const
}

export function useGetApiV1MovieCastSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MovieCastSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['movie-cast'].search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MovieCastSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MovieCastSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['movie-cast'].search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MovieCastSearchallParamKey(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
) {
  return ['api', '/api/v1/movie-cast/searchall/{param}', params] as const
}

export function useGetApiV1MovieCastSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MovieCastSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['movie-cast']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MovieCastSearchallParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MovieCastSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['movie-cast']
          .searchall(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MovieSearchMovieTitleKey(
  params: Parameters<typeof client.api.v1.movie.search>[0],
) {
  return ['api', '/api/v1/movie/search/{movie_title}', params] as const
}

export function useGetApiV1MovieSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.movie.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.movie.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MovieSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.movie.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MovieSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.movie.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.movie.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MovieSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.movie.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1NewsSearchTitleKey(
  params: Parameters<typeof client.api.v1.news.search>[0],
) {
  return ['api', '/api/v1/news/search/{title}', params] as const
}

export function useGetApiV1NewsSearchTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.news.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.news.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NewsSearchTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.news.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1NewsSearchTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.news.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.news.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1NewsSearchTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.news.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PeopleSearchUserKey(
  params: Parameters<typeof client.api.v1.people.search>[0],
) {
  return ['api', '/api/v1/people/search/{user}', params] as const
}

export function useGetApiV1PeopleSearchUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.people.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.people.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PeopleSearchUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.people.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PeopleSearchUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.people.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.people.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PeopleSearchUserKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.people.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ShowtimeSearchallParamKey(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
) {
  return ['api', '/api/v1/showtime/searchall/{param}', params] as const
}

export function useGetApiV1ShowtimeSearchallParam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.showtime.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ShowtimeSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.showtime.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ShowtimeSearchallParam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.showtime.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.showtime.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ShowtimeSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.showtime.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchlistSearchMovieTitleKey(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
) {
  return ['api', '/api/v1/watchlist/search/{movie_title}', params] as const
}

export function useGetApiV1WatchlistSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchlistSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watchlist.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchlistSearchMovieTitle<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.search>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchlistSearchMovieTitleKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watchlist.search(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WatchlistSearchallParamKey(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
) {
  return ['api', '/api/v1/watchlist/searchall/{param}', params] as const
}

export function useGetApiV1WatchlistSearchallParam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchlistSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watchlist.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WatchlistSearchallParam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.watchlist.searchall>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WatchlistSearchallParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.watchlist.searchall(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
