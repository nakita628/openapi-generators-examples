import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1CinemaDetailSearchCinemaNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0]>,
) {
  return ['api', '/api/v1/cinema-detail/search/{cinema_name}', toValue(params)] as const
}

export function getApiV1CinemaDetailSearchCinemaNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CinemaDetailSearchCinemaNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['cinema-detail']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-detail']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['cinema-detail']['search']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CinemaDetailSearchCinemaNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CinemaDetailSearchCinemaNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['cinema-detail']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CinemaScheduleSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0]>,
) {
  return ['api', '/api/v1/cinema-schedule/search/{movie_title}', toValue(params)] as const
}

export function getApiV1CinemaScheduleSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CinemaScheduleSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['cinema-schedule']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-schedule']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['search']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CinemaScheduleSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CinemaScheduleSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['cinema-schedule']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CinemaScheduleSearchallParamQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0]>,
) {
  return ['api', '/api/v1/cinema-schedule/searchall/{param}', toValue(params)] as const
}

export function getApiV1CinemaScheduleSearchallParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1CinemaScheduleSearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['cinema-schedule']
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['cinema-schedule']['searchall']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['cinema-schedule']['searchall']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CinemaScheduleSearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CinemaScheduleSearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['cinema-schedule']
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0]
  >,
) {
  return ['api', '/api/v1/cinema-shedule-showtime/search/{movie_title}', toValue(params)] as const
}

export function getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['cinema-shedule-showtime']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['search']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['search']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CinemaSheduleShowtimeSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['cinema-shedule-showtime']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CinemaSheduleShowtimeSearchallParamQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0]
  >,
) {
  return ['api', '/api/v1/cinema-shedule-showtime/searchall/{param}', toValue(params)] as const
}

export function getApiV1CinemaSheduleShowtimeSearchallParamQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1CinemaSheduleShowtimeSearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['cinema-shedule-showtime']
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1)['cinema-shedule-showtime']['searchall']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CinemaSheduleShowtimeSearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CinemaSheduleShowtimeSearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['cinema-shedule-showtime']
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CinemaSearchIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.cinema.search>[0]>,
) {
  return ['api', '/api/v1/cinema/search/{id}', toValue(params)] as const
}

export function getApiV1CinemaSearchIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.cinema.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.cinema.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CinemaSearchIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.cinema
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.cinema.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.cinema.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CinemaSearchIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CinemaSearchIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.cinema
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyCreditsSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['company-credits']['search']>[0]>,
) {
  return ['api', '/api/v1/company-credits/search/{movie_title}', toValue(params)] as const
}

export function getApiV1CompanyCreditsSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['company-credits']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyCreditsSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['company-credits']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['company-credits']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['search']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyCreditsSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyCreditsSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['company-credits']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanyCreditsSearchallParamQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0]>,
) {
  return ['api', '/api/v1/company-credits/searchall/{param}', toValue(params)] as const
}

export function getApiV1CompanyCreditsSearchallParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyCreditsSearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['company-credits']
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['company-credits']['searchall']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['company-credits']['searchall']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyCreditsSearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyCreditsSearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['company-credits']
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CompanySearchCompanyNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search>[0]>,
) {
  return ['api', '/api/v1/company/search/{company_name}', toValue(params)] as const
}

export function getApiV1CompanySearchCompanyNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.company.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanySearchCompanyNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanySearchCompanyNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanySearchCompanyNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['filmography-type']['search']>[0]>,
) {
  return [
    'api',
    '/api/v1/filmography-type/search/{filmography_description}',
    toValue(params),
  ] as const
}

export function getApiV1FilmographyTypeSearchFilmographyDescriptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['filmography-type']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['filmography-type']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['filmography-type']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['filmography-type']['search']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1FilmographyTypeSearchFilmographyDescriptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['filmography-type']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1FilmographySearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filmography.search>[0]>,
) {
  return ['api', '/api/v1/filmography/search/{movie_title}', toValue(params)] as const
}

export function getApiV1FilmographySearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filmography.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.filmography.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1FilmographySearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.filmography
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filmography.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FilmographySearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1FilmographySearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.filmography
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1FilmographySearchallParamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filmography.searchall>[0]>,
) {
  return ['api', '/api/v1/filmography/searchall/{param}', toValue(params)] as const
}

export function getApiV1FilmographySearchallParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filmography.searchall>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.filmography.searchall>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1FilmographySearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.filmography
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filmography.searchall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.filmography.searchall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1FilmographySearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1FilmographySearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.filmography
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1GenreTypeSearchGenreDescriptionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['genre-type']['search']>[0]>,
) {
  return ['api', '/api/v1/genre-type/search/{genre_description}', toValue(params)] as const
}

export function getApiV1GenreTypeSearchGenreDescriptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['genre-type']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GenreTypeSearchGenreDescriptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['genre-type']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['genre-type']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['genre-type']['search']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenreTypeSearchGenreDescriptionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1GenreTypeSearchGenreDescriptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['genre-type']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1GenreSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.genre.search>[0]>,
) {
  return ['api', '/api/v1/genre/search/{movie_title}', toValue(params)] as const
}

export function getApiV1GenreSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.genre.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.genre.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GenreSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.genre
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.genre.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenreSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1GenreSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.genre
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1GenreSearchallMovieGenreTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.genre.searchall>[0]>,
) {
  return ['api', '/api/v1/genre/searchall/{movie_genre_type}', toValue(params)] as const
}

export function getApiV1GenreSearchallMovieGenreTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.genre.searchall>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.genre.searchall>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GenreSearchallMovieGenreTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.genre
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.genre.searchall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.genre.searchall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GenreSearchallMovieGenreTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1GenreSearchallMovieGenreTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.genre
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1JobSearchJobTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.job.search>[0]>,
) {
  return ['api', '/api/v1/job/search/{job_title}', toValue(params)] as const
}

export function getApiV1JobSearchJobTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.job.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.job.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1JobSearchJobTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.job
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.job.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.job.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1JobSearchJobTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1JobSearchJobTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.job
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1JobSearchallCompanyNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.job.searchall>[0]>,
) {
  return ['api', '/api/v1/job/searchall/{company_name}', toValue(params)] as const
}

export function getApiV1JobSearchallCompanyNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.job.searchall>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.job.searchall>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1JobSearchallCompanyNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.job
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.job.searchall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.job.searchall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1JobSearchallCompanyNameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1JobSearchallCompanyNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.job
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MediaSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.media.search>[0]>,
) {
  return ['api', '/api/v1/media/search/{movie_title}', toValue(params)] as const
}

export function getApiV1MediaSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.media.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.media.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MediaSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.media
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.media.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.media.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MediaSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1MediaSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.media
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MediaSearchallUserQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.media.searchall>[0]>,
) {
  return ['api', '/api/v1/media/searchall/{user}', toValue(params)] as const
}

export function getApiV1MediaSearchallUserQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.media.searchall>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.media.searchall>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MediaSearchallUserQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.media
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.media.searchall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.media.searchall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MediaSearchallUserQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1MediaSearchallUserQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.media
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MovieCastSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['movie-cast']['search']>[0]>,
) {
  return ['api', '/api/v1/movie-cast/search/{movie_title}', toValue(params)] as const
}

export function getApiV1MovieCastSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['movie-cast']['search']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MovieCastSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['movie-cast']
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['movie-cast']['search']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['search']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MovieCastSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1MovieCastSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['movie-cast']
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MovieCastSearchallParamQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0]>,
) {
  return ['api', '/api/v1/movie-cast/searchall/{param}', toValue(params)] as const
}

export function getApiV1MovieCastSearchallParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MovieCastSearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['movie-cast']
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['movie-cast']['searchall']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['movie-cast']['searchall']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MovieCastSearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1MovieCastSearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['movie-cast']
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1MovieSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.movie.search>[0]>,
) {
  return ['api', '/api/v1/movie/search/{movie_title}', toValue(params)] as const
}

export function getApiV1MovieSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.movie.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.movie.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MovieSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.movie
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.movie.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.movie.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MovieSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1MovieSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.movie
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1NewsSearchTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.news.search>[0]>,
) {
  return ['api', '/api/v1/news/search/{title}', toValue(params)] as const
}

export function getApiV1NewsSearchTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.news.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.news.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1NewsSearchTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.news
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.news.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.news.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1NewsSearchTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1NewsSearchTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.news
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PeopleSearchUserQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.people.search>[0]>,
) {
  return ['api', '/api/v1/people/search/{user}', toValue(params)] as const
}

export function getApiV1PeopleSearchUserQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.people.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.people.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PeopleSearchUserQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.people
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.people.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.people.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PeopleSearchUserQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1PeopleSearchUserQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.people
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ShowtimeSearchallParamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.showtime.searchall>[0]>,
) {
  return ['api', '/api/v1/showtime/searchall/{param}', toValue(params)] as const
}

export function getApiV1ShowtimeSearchallParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.showtime.searchall>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.showtime.searchall>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ShowtimeSearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.showtime
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.showtime.searchall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.showtime.searchall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ShowtimeSearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1ShowtimeSearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.showtime
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchlistSearchMovieTitleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watchlist.search>[0]>,
) {
  return ['api', '/api/v1/watchlist/search/{movie_title}', toValue(params)] as const
}

export function getApiV1WatchlistSearchMovieTitleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watchlist.search>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watchlist.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchlistSearchMovieTitleQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watchlist
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watchlist.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchlistSearchMovieTitleQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchlistSearchMovieTitleQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watchlist
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WatchlistSearchallParamQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watchlist.searchall>[0]>,
) {
  return ['api', '/api/v1/watchlist/searchall/{param}', toValue(params)] as const
}

export function getApiV1WatchlistSearchallParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watchlist.searchall>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WatchlistSearchallParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.watchlist
        .searchall(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.watchlist.searchall>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.watchlist.searchall>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WatchlistSearchallParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiV1WatchlistSearchallParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.watchlist
          .searchall(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
