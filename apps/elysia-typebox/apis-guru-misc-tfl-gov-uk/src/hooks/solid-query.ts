import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAccidentStatsKey() {
  return ['AccidentStats'] as const
}

export function getAirQualityKey() {
  return ['AirQuality'] as const
}

export function getBikePointKey() {
  return ['BikePoint'] as const
}

export function getCabwiseKey() {
  return ['Cabwise'] as const
}

export function getJourneyKey() {
  return ['Journey'] as const
}

export function getLineKey() {
  return ['Line'] as const
}

export function getModeKey() {
  return ['Mode'] as const
}

export function getOccupancyKey() {
  return ['Occupancy'] as const
}

export function getPlaceKey() {
  return ['Place'] as const
}

export function getRoadKey() {
  return ['Road'] as const
}

export function getSearchKey() {
  return ['Search'] as const
}

export function getStopPointKey() {
  return ['StopPoint'] as const
}

export function getTravelTimesKey() {
  return ['TravelTimes'] as const
}

export function getVehicleKey() {
  return ['Vehicle'] as const
}

export function getAccidentStatsYearQueryKey(params: Parameters<typeof client.AccidentStats>[0]) {
  return ['AccidentStats', '/AccidentStats/{year}', params] as const
}

export function getAccidentStatsYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.AccidentStats>[0],
  options?: Parameters<ReturnType<typeof client.AccidentStats>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccidentStatsYearQueryKey>
  >({
    queryKey: getAccidentStatsYearQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .AccidentStats(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccidentStatsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.AccidentStats>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccidentStatsYearQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.AccidentStats>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccidentStatsYearQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAirQualityQueryKey() {
  return ['AirQuality', '/AirQuality'] as const
}

export function getAirQualityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.AirQuality.get>>['error'], null>,
>(options?: Parameters<typeof client.AirQuality.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAirQualityQueryKey>
  >({
    queryKey: getAirQualityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.AirQuality.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAirQuality<
  TData = Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.AirQuality.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAirQualityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.AirQuality.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAirQualityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBikePointQueryKey() {
  return ['BikePoint', '/BikePoint'] as const
}

export function getBikePointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BikePoint.get>>['error'], null>,
>(options?: Parameters<typeof client.BikePoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBikePointQueryKey>
  >({
    queryKey: getBikePointQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BikePoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBikePoint<
  TData = Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BikePoint.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBikePointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BikePoint.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBikePointQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBikePointSearchQueryKey(
  options: Parameters<typeof client.BikePoint.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BikePoint', '/BikePoint/Search', keyArgs] as const
}

export function getBikePointSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BikePoint.Search.get>>['error'], null>,
>(options: Parameters<typeof client.BikePoint.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBikePointSearchQueryKey>
  >({
    queryKey: getBikePointSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.BikePoint.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBikePointSearch<
  TData = Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BikePoint.Search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBikePointSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BikePoint.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBikePointSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBikePointIdQueryKey(params: Parameters<typeof client.BikePoint>[0]) {
  return ['BikePoint', '/BikePoint/{id}', params] as const
}

export function getBikePointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.BikePoint>[0],
  options?: Parameters<ReturnType<typeof client.BikePoint>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBikePointIdQueryKey>
  >({
    queryKey: getBikePointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .BikePoint(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createBikePointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.BikePoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBikePointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BikePoint>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBikePointIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCabwiseSearchQueryKey(options: Parameters<typeof client.Cabwise.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Cabwise', '/Cabwise/search', keyArgs] as const
}

export function getCabwiseSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Cabwise.search.get>>['error'], null>,
>(options: Parameters<typeof client.Cabwise.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCabwiseSearchQueryKey>
  >({
    queryKey: getCabwiseSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Cabwise.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCabwiseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Cabwise.search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCabwiseSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Cabwise.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCabwiseSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getJourneyJourneyResultsFromToToQueryKey(
  params: Parameters<typeof client.Journey.JourneyResults>[0],
  params2: Parameters<ReturnType<typeof client.Journey.JourneyResults>['to']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Journey', '/Journey/JourneyResults/{from}/to/{to}', params, params2, keyArgs] as const
}

export function getJourneyJourneyResultsFromToToQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Journey.JourneyResults>[0],
  params2: Parameters<ReturnType<typeof client.Journey.JourneyResults>['to']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJourneyJourneyResultsFromToToQueryKey>
  >({
    queryKey: getJourneyJourneyResultsFromToToQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Journey.JourneyResults(params)
        .to(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createJourneyJourneyResultsFromToTo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Journey.JourneyResults>[0],
  params2: () => Parameters<ReturnType<typeof client.Journey.JourneyResults>['to']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJourneyJourneyResultsFromToToQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getJourneyJourneyResultsFromToToQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getJourneyMetaModesQueryKey() {
  return ['Journey', '/Journey/Meta/Modes'] as const
}

export function getJourneyMetaModesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>['error'], null>,
>(options?: Parameters<typeof client.Journey.Meta.Modes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJourneyMetaModesQueryKey>
  >({
    queryKey: getJourneyMetaModesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Journey.Meta.Modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJourneyMetaModes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getJourneyMetaModesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Journey.Meta.Modes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getJourneyMetaModesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLineMetaDisruptionCategoriesQueryKey() {
  return ['Line', '/Line/Meta/DisruptionCategories'] as const
}

export function getLineMetaDisruptionCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Line.Meta.DisruptionCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineMetaDisruptionCategoriesQueryKey>
  >({
    queryKey: getLineMetaDisruptionCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Meta.DisruptionCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineMetaDisruptionCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineMetaDisruptionCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.DisruptionCategories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineMetaDisruptionCategoriesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLineMetaModesQueryKey() {
  return ['Line', '/Line/Meta/Modes'] as const
}

export function getLineMetaModesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>['error'], null>,
>(options?: Parameters<typeof client.Line.Meta.Modes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLineMetaModesQueryKey>
  >({
    queryKey: getLineMetaModesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Meta.Modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineMetaModes<
  TData = Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLineMetaModesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.Modes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineMetaModesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLineMetaServiceTypesQueryKey() {
  return ['Line', '/Line/Meta/ServiceTypes'] as const
}

export function getLineMetaServiceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Line.Meta.ServiceTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLineMetaServiceTypesQueryKey>
  >({
    queryKey: getLineMetaServiceTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Meta.ServiceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineMetaServiceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineMetaServiceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.ServiceTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineMetaServiceTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLineMetaSeverityQueryKey() {
  return ['Line', '/Line/Meta/Severity'] as const
}

export function getLineMetaSeverityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>['error'], null>,
>(options?: Parameters<typeof client.Line.Meta.Severity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLineMetaSeverityQueryKey>
  >({
    queryKey: getLineMetaSeverityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Meta.Severity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineMetaSeverity<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineMetaSeverityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.Severity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineMetaSeverityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLineModeModesQueryKey(params: Parameters<typeof client.Line.Mode>[0]) {
  return ['Line', '/Line/Mode/{modes}', params] as const
}

export function getLineModeModesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Line.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Line.Mode>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineModeModesQueryKey>
  >({
    queryKey: getLineModeModesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Mode(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineModeModes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Line.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineModeModesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineModeModesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineModeModesDisruptionQueryKey(params: Parameters<typeof client.Line.Mode>[0]) {
  return ['Line', '/Line/Mode/{modes}/Disruption', params] as const
}

export function getLineModeModesDisruptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Disruption']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineModeModesDisruptionQueryKey>
  >({
    queryKey: getLineModeModesDisruptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Mode(params).Disruption.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineModeModesDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineModeModesDisruptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['Disruption']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineModeModesDisruptionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLineModeModesRouteQueryKey(
  params: Parameters<typeof client.Line.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Route']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Mode/{modes}/Route', params, keyArgs] as const
}

export function getLineModeModesRouteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Route']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineModeModesRouteQueryKey>
  >({
    queryKey: getLineModeModesRouteQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Mode(params).Route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineModeModesRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineModeModesRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['Route']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineModeModesRouteQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLineModeModesStatusQueryKey(
  params: Parameters<typeof client.Line.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Mode/{modes}/Status', params, keyArgs] as const
}

export function getLineModeModesStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineModeModesStatusQueryKey>
  >({
    queryKey: getLineModeModesStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Mode(params).Status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineModeModesStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineModeModesStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['Status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineModeModesStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLineRouteQueryKey(options?: Parameters<typeof client.Line.Route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Route', keyArgs] as const
}

export function getLineRouteQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Route.get>>['error'], null>,
>(options?: Parameters<typeof client.Line.Route.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLineRouteQueryKey>
  >({
    queryKey: getLineRouteQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineRoute<
  TData = Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Route.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLineRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Route.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineRouteQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLineSearchQueryQueryKey(
  params: Parameters<typeof client.Line.Search>[0],
  options?: Parameters<ReturnType<typeof client.Line.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Search/{query}', params, keyArgs] as const
}

export function getLineSearchQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line.Search>[0],
  options?: Parameters<ReturnType<typeof client.Line.Search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineSearchQueryQueryKey>
  >({
    queryKey: getLineSearchQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Search(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineSearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line.Search>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineSearchQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineSearchQueryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineStatusSeverityQueryKey(params: Parameters<typeof client.Line.Status>[0]) {
  return ['Line', '/Line/Status/{severity}', params] as const
}

export function getLineStatusSeverityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line.Status>[0],
  options?: Parameters<ReturnType<typeof client.Line.Status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineStatusSeverityQueryKey>
  >({
    queryKey: getLineStatusSeverityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Line.Status(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLineStatusSeverity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line.Status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineStatusSeverityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineStatusSeverityQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getLineIdsQueryKey(params: Parameters<typeof client.Line>[0]) {
  return ['Line', '/Line/{ids}', params] as const
}

export function getLineIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdsQueryKey>
  >({
    queryKey: getLineIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Line>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineIdsArrivalsStopPointIdQueryKey(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Arrivals']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{ids}/Arrivals/{stopPointId}', params, params2, keyArgs] as const
}

export function getLineIdsArrivalsStopPointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Arrivals']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdsArrivalsStopPointIdQueryKey>
  >({
    queryKey: getLineIdsArrivalsStopPointIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Arrivals(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdsArrivalsStopPointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  params2: () => Parameters<ReturnType<typeof client.Line>['Arrivals']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdsArrivalsStopPointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineIdsArrivalsStopPointIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLineIdsDisruptionQueryKey(params: Parameters<typeof client.Line>[0]) {
  return ['Line', '/Line/{ids}/Disruption', params] as const
}

export function getLineIdsDisruptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['Disruption']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdsDisruptionQueryKey>
  >({
    queryKey: getLineIdsDisruptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Disruption.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdsDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdsDisruptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['Disruption']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineIdsDisruptionQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineIdsRouteQueryKey(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['Route']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{ids}/Route', params, keyArgs] as const
}

export function getLineIdsRouteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['Route']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdsRouteQueryKey>
  >({
    queryKey: getLineIdsRouteQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Route.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdsRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdsRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['Route']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineIdsRouteQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineIdsStatusQueryKey(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{ids}/Status', params, keyArgs] as const
}

export function getLineIdsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['Status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdsStatusQueryKey>
  >({
    queryKey: getLineIdsStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdsStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdsStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['Status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineIdsStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineIdsStatusStartDateToEndDateQueryKey(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Status']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Line',
    '/Line/{ids}/Status/{StartDate}/to/{EndDate}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getLineIdsStatusStartDateToEndDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Status']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>[0],
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdsStatusStartDateToEndDateQueryKey>
  >({
    queryKey: getLineIdsStatusStartDateToEndDateQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Status(params2)
        .to(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdsStatusStartDateToEndDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  params2: () => Parameters<ReturnType<typeof client.Line>['Status']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdsStatusStartDateToEndDateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLineIdsStatusStartDateToEndDateQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLineIdRouteSequenceDirectionQueryKey(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Route']['Sequence']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{id}/Route/Sequence/{direction}', params, params2, keyArgs] as const
}

export function getLineIdRouteSequenceDirectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Route']['Sequence']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdRouteSequenceDirectionQueryKey>
  >({
    queryKey: getLineIdRouteSequenceDirectionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Route.Sequence(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdRouteSequenceDirection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  params2: () => Parameters<ReturnType<typeof client.Line>['Route']['Sequence']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdRouteSequenceDirectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineIdRouteSequenceDirectionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLineIdStopPointsQueryKey(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['StopPoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{id}/StopPoints', params, keyArgs] as const
}

export function getLineIdStopPointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  options?: Parameters<ReturnType<typeof client.Line>['StopPoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdStopPointsQueryKey>
  >({
    queryKey: getLineIdStopPointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .StopPoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdStopPoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdStopPointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['StopPoints']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLineIdStopPointsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getLineIdTimetableFromStopPointIdQueryKey(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Timetable']>[0],
) {
  return ['Line', '/Line/{id}/Timetable/{fromStopPointId}', params, params2] as const
}

export function getLineIdTimetableFromStopPointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Timetable']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdTimetableFromStopPointIdQueryKey>
  >({
    queryKey: getLineIdTimetableFromStopPointIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Timetable(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdTimetableFromStopPointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  params2: () => Parameters<ReturnType<typeof client.Line>['Timetable']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdTimetableFromStopPointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineIdTimetableFromStopPointIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Timetable']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>[0],
) {
  return [
    'Line',
    '/Line/{id}/Timetable/{fromStopPointId}/to/{toStopPointId}',
    params,
    params2,
    params3,
  ] as const
}

export function getLineIdTimetableFromStopPointIdToToStopPointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Line>[0],
  params2: Parameters<ReturnType<typeof client.Line>['Timetable']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey>
  >({
    queryKey: getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Line(params)
        .Timetable(params2)
        .to(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLineIdTimetableFromStopPointIdToToStopPointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Line>[0],
  params2: () => Parameters<ReturnType<typeof client.Line>['Timetable']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLineIdTimetableFromStopPointIdToToStopPointIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getModeActiveServiceTypesQueryKey() {
  return ['Mode', '/Mode/ActiveServiceTypes'] as const
}

export function getModeActiveServiceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Mode.ActiveServiceTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModeActiveServiceTypesQueryKey>
  >({
    queryKey: getModeActiveServiceTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Mode.ActiveServiceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createModeActiveServiceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModeActiveServiceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Mode.ActiveServiceTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModeActiveServiceTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getModeModeArrivalsQueryKey(
  params: Parameters<typeof client.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Mode>['Arrivals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Mode', '/Mode/{mode}/Arrivals', params, keyArgs] as const
}

export function getModeModeArrivalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Mode>[0],
  options?: Parameters<ReturnType<typeof client.Mode>['Arrivals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getModeModeArrivalsQueryKey>
  >({
    queryKey: getModeModeArrivalsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Mode(params)
        .Arrivals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createModeModeArrivals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getModeModeArrivalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Mode>['Arrivals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModeModeArrivalsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getOccupancyBikePointsIdsQueryKey(
  params: Parameters<typeof client.Occupancy.BikePoints>[0],
) {
  return ['Occupancy', '/Occupancy/BikePoints/{ids}', params] as const
}

export function getOccupancyBikePointsIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Occupancy.BikePoints>[0],
  options?: Parameters<ReturnType<typeof client.Occupancy.BikePoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOccupancyBikePointsIdsQueryKey>
  >({
    queryKey: getOccupancyBikePointsIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Occupancy.BikePoints(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOccupancyBikePointsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Occupancy.BikePoints>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOccupancyBikePointsIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Occupancy.BikePoints>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOccupancyBikePointsIdsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOccupancyCarParkQueryKey() {
  return ['Occupancy', '/Occupancy/CarPark'] as const
}

export function getOccupancyCarParkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>['error'], null>,
>(options?: Parameters<typeof client.Occupancy.CarPark.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOccupancyCarParkQueryKey>
  >({
    queryKey: getOccupancyCarParkQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Occupancy.CarPark.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOccupancyCarPark<
  TData = Extract<
    Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOccupancyCarParkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Occupancy.CarPark.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOccupancyCarParkQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOccupancyCarParkIdQueryKey(
  params: Parameters<typeof client.Occupancy.CarPark>[0],
) {
  return ['Occupancy', '/Occupancy/CarPark/{id}', params] as const
}

export function getOccupancyCarParkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Occupancy.CarPark>[0],
  options?: Parameters<ReturnType<typeof client.Occupancy.CarPark>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOccupancyCarParkIdQueryKey>
  >({
    queryKey: getOccupancyCarParkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Occupancy.CarPark(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOccupancyCarParkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Occupancy.CarPark>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOccupancyCarParkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Occupancy.CarPark>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOccupancyCarParkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOccupancyChargeConnectorQueryKey() {
  return ['Occupancy', '/Occupancy/ChargeConnector'] as const
}

export function getOccupancyChargeConnectorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>['error'], null>,
>(options?: Parameters<typeof client.Occupancy.ChargeConnector.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOccupancyChargeConnectorQueryKey>
  >({
    queryKey: getOccupancyChargeConnectorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Occupancy.ChargeConnector.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOccupancyChargeConnector<
  TData = Extract<
    Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOccupancyChargeConnectorQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Occupancy.ChargeConnector.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOccupancyChargeConnectorQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOccupancyChargeConnectorIdsQueryKey(
  params: Parameters<typeof client.Occupancy.ChargeConnector>[0],
) {
  return ['Occupancy', '/Occupancy/ChargeConnector/{ids}', params] as const
}

export function getOccupancyChargeConnectorIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Occupancy.ChargeConnector>[0],
  options?: Parameters<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOccupancyChargeConnectorIdsQueryKey>
  >({
    queryKey: getOccupancyChargeConnectorIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Occupancy.ChargeConnector(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOccupancyChargeConnectorIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Occupancy.ChargeConnector>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOccupancyChargeConnectorIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOccupancyChargeConnectorIdsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlaceQueryKey(options?: Parameters<typeof client.Place.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place', keyArgs] as const
}

export function getPlaceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.get>>['error'], null>,
>(options?: Parameters<typeof client.Place.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceQueryKey>
  >({
    queryKey: getPlaceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Place.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlace<
  TData = Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Place.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlaceAddressStreetsPostcodeQueryKey(
  params: Parameters<typeof client.Place.Address.Streets>[0],
  options: Parameters<ReturnType<typeof client.Place.Address.Streets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/Address/Streets/{Postcode}', params, keyArgs] as const
}

export function getPlaceAddressStreetsPostcodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Place.Address.Streets>[0],
  options: Parameters<ReturnType<typeof client.Place.Address.Streets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceAddressStreetsPostcodeQueryKey>
  >({
    queryKey: getPlaceAddressStreetsPostcodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Place.Address.Streets(params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceAddressStreetsPostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Place.Address.Streets>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceAddressStreetsPostcodeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Place.Address.Streets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPlaceAddressStreetsPostcodeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPlaceMetaCategoriesQueryKey() {
  return ['Place', '/Place/Meta/Categories'] as const
}

export function getPlaceMetaCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>['error'], null>,
>(options?: Parameters<typeof client.Place.Meta.Categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceMetaCategoriesQueryKey>
  >({
    queryKey: getPlaceMetaCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Place.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceMetaCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Place.Meta.Categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaceMetaCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlaceMetaPlaceTypesQueryKey() {
  return ['Place', '/Place/Meta/PlaceTypes'] as const
}

export function getPlaceMetaPlaceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.Place.Meta.PlaceTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceMetaPlaceTypesQueryKey>
  >({
    queryKey: getPlaceMetaPlaceTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Place.Meta.PlaceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceMetaPlaceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceMetaPlaceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Place.Meta.PlaceTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaceMetaPlaceTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlaceSearchQueryKey(options: Parameters<typeof client.Place.Search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/Search', keyArgs] as const
}

export function getPlaceSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Search.get>>['error'], null>,
>(options: Parameters<typeof client.Place.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceSearchQueryKey>
  >({
    queryKey: getPlaceSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Place.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceSearch<
  TData = Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Place.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getPlaceSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPlaceTypeTypesQueryKey(
  params: Parameters<typeof client.Place.Type>[0],
  options?: Parameters<ReturnType<typeof client.Place.Type>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/Type/{types}', params, keyArgs] as const
}

export function getPlaceTypeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Place.Type>[0],
  options?: Parameters<ReturnType<typeof client.Place.Type>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceTypeTypesQueryKey>
  >({
    queryKey: getPlaceTypeTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Place.Type(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceTypeTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Place.Type>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceTypeTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Place.Type>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaceTypeTypesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPlaceIdQueryKey(
  params: Parameters<typeof client.Place>[0],
  options?: Parameters<ReturnType<typeof client.Place>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/{id}', params, keyArgs] as const
}

export function getPlaceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Place>[0],
  options?: Parameters<ReturnType<typeof client.Place>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceIdQueryKey>
  >({
    queryKey: getPlaceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Place(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Place>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Place>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPlaceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPlaceTypeAtLatLonQueryKey(
  params: Parameters<typeof client.Place>[0],
  params2: Parameters<ReturnType<typeof client.Place>['At']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Place>['At']>>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/{type}/At/{Lat}/{Lon}', params, params2, params3, keyArgs] as const
}

export function getPlaceTypeAtLatLonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Place>[0],
  params2: Parameters<ReturnType<typeof client.Place>['At']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Place>['At']>>[0],
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceTypeAtLatLonQueryKey>
  >({
    queryKey: getPlaceTypeAtLatLonQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Place(params)
        .At(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceTypeAtLatLon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Place>[0],
  params2: () => Parameters<ReturnType<typeof client.Place>['At']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Place>['At']>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceTypeAtLatLonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPlaceTypeAtLatLonQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPlaceTypeOverlayZLatLonWidthHeightQueryKey(
  params: Parameters<typeof client.Place>[0],
  params2: Parameters<ReturnType<typeof client.Place>['overlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Place>['overlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Place',
    '/Place/{type}/overlay/{z}/{Lat}/{Lon}/{width}/{height}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    keyArgs,
  ] as const
}

export function getPlaceTypeOverlayZLatLonWidthHeightQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Place>[0],
  params2: Parameters<ReturnType<typeof client.Place>['overlay']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.Place>['overlay']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>[0],
  params5: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
  >[0],
  params6: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlaceTypeOverlayZLatLonWidthHeightQueryKey>
  >({
    queryKey: getPlaceTypeOverlayZLatLonWidthHeightQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
      params6,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Place(params)
        .overlay(params2)(params3)(params4)(params5)(params6)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createPlaceTypeOverlayZLatLonWidthHeight<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Place>[0],
  params2: () => Parameters<ReturnType<typeof client.Place>['overlay']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.Place>['overlay']>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>[0],
  params5: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
  >[0],
  params6: () => Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPlaceTypeOverlayZLatLonWidthHeightQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getPlaceTypeOverlayZLatLonWidthHeightQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        params6(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getRoadQueryKey() {
  return ['Road', '/Road'] as const
}

export function getRoadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.get>>['error'], null>,
>(options?: Parameters<typeof client.Road.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoadQueryKey>
  >({
    queryKey: getRoadQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Road.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoad<
  TData = Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRoadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Road.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoadQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRoadMetaCategoriesQueryKey() {
  return ['Road', '/Road/Meta/Categories'] as const
}

export function getRoadMetaCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>['error'], null>,
>(options?: Parameters<typeof client.Road.Meta.Categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoadMetaCategoriesQueryKey>
  >({
    queryKey: getRoadMetaCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Road.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoadMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadMetaCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Road.Meta.Categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoadMetaCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRoadMetaSeveritiesQueryKey() {
  return ['Road', '/Road/Meta/Severities'] as const
}

export function getRoadMetaSeveritiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>['error'], null>,
>(options?: Parameters<typeof client.Road.Meta.Severities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoadMetaSeveritiesQueryKey>
  >({
    queryKey: getRoadMetaSeveritiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Road.Meta.Severities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoadMetaSeverities<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadMetaSeveritiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Road.Meta.Severities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoadMetaSeveritiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRoadAllDisruptionDisruptionIdsQueryKey(
  params: Parameters<typeof client.Road.all.Disruption>[0],
  options?: Parameters<ReturnType<typeof client.Road.all.Disruption>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/all/Disruption/{disruptionIds}', params, keyArgs] as const
}

export function getRoadAllDisruptionDisruptionIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Road.all.Disruption>[0],
  options?: Parameters<ReturnType<typeof client.Road.all.Disruption>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoadAllDisruptionDisruptionIdsQueryKey>
  >({
    queryKey: getRoadAllDisruptionDisruptionIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Road.all
        .Disruption(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoadAllDisruptionDisruptionIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Road.all.Disruption>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadAllDisruptionDisruptionIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road.all.Disruption>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoadAllDisruptionDisruptionIdsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getRoadAllStreetDisruptionQueryKey(
  options: Parameters<typeof client.Road.all.Street.Disruption.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/all/Street/Disruption', keyArgs] as const
}

export function getRoadAllStreetDisruptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.Road.all.Street.Disruption.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoadAllStreetDisruptionQueryKey>
  >({
    queryKey: getRoadAllStreetDisruptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Road.all.Street.Disruption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRoadAllStreetDisruption<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadAllStreetDisruptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Road.all.Street.Disruption.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRoadAllStreetDisruptionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRoadIdsQueryKey(params: Parameters<typeof client.Road>[0]) {
  return ['Road', '/Road/{ids}', params] as const
}

export function getRoadIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Road>[0],
  options?: Parameters<ReturnType<typeof client.Road>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoadIdsQueryKey>
  >({
    queryKey: getRoadIdsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Road(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoadIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Road>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoadIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRoadIdsDisruptionQueryKey(
  params: Parameters<typeof client.Road>[0],
  options?: Parameters<ReturnType<typeof client.Road>['Disruption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/{ids}/Disruption', params, keyArgs] as const
}

export function getRoadIdsDisruptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Road>[0],
  options?: Parameters<ReturnType<typeof client.Road>['Disruption']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoadIdsDisruptionQueryKey>
  >({
    queryKey: getRoadIdsDisruptionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Road(params)
        .Disruption.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoadIdsDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Road>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadIdsDisruptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road>['Disruption']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoadIdsDisruptionQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRoadIdsStatusQueryKey(
  params: Parameters<typeof client.Road>[0],
  options?: Parameters<ReturnType<typeof client.Road>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/{ids}/Status', params, keyArgs] as const
}

export function getRoadIdsStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Road>[0],
  options?: Parameters<ReturnType<typeof client.Road>['Status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoadIdsStatusQueryKey>
  >({
    queryKey: getRoadIdsStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Road(params)
        .Status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRoadIdsStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Road>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRoadIdsStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road>['Status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRoadIdsStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSearchQueryKey(options: Parameters<typeof client.Search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.get>>['error'], null>,
>(options: Parameters<typeof client.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearch<
  TData = Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchBusSchedulesQueryKey(
  options: Parameters<typeof client.Search.BusSchedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search/BusSchedules', keyArgs] as const
}

export function getSearchBusSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.BusSchedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.BusSchedules.get>>['error'], null>,
>(options: Parameters<typeof client.Search.BusSchedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Search.BusSchedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchBusSchedulesQueryKey>
  >({
    queryKey: getSearchBusSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Search.BusSchedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchBusSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.BusSchedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.BusSchedules.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.BusSchedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchBusSchedulesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Search.BusSchedules.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSearchBusSchedulesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchMetaCategoriesQueryKey() {
  return ['Search', '/Search/Meta/Categories'] as const
}

export function getSearchMetaCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>['error'], null>,
>(options?: Parameters<typeof client.Search.Meta.Categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMetaCategoriesQueryKey>
  >({
    queryKey: getSearchMetaCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Search.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchMetaCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Search.Meta.Categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchMetaCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchMetaSearchProvidersQueryKey() {
  return ['Search', '/Search/Meta/SearchProviders'] as const
}

export function getSearchMetaSearchProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Search.Meta.SearchProviders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMetaSearchProvidersQueryKey>
  >({
    queryKey: getSearchMetaSearchProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Search.Meta.SearchProviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchMetaSearchProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchMetaSearchProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Search.Meta.SearchProviders.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchMetaSearchProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSearchMetaSortsQueryKey() {
  return ['Search', '/Search/Meta/Sorts'] as const
}

export function getSearchMetaSortsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>['error'], null>,
>(options?: Parameters<typeof client.Search.Meta.Sorts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchMetaSortsQueryKey>
  >({
    queryKey: getSearchMetaSortsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Search.Meta.Sorts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSearchMetaSorts<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSearchMetaSortsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Search.Meta.Sorts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSearchMetaSortsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointQueryKey(options: Parameters<typeof client.StopPoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint', keyArgs] as const
}

export function getStopPointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.get>>['error'], null>,
>(options: Parameters<typeof client.StopPoint.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointQueryKey>
  >({
    queryKey: getStopPointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPoint<
  TData = Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.StopPoint.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStopPointQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointMetaCategoriesQueryKey() {
  return ['StopPoint', '/StopPoint/Meta/Categories'] as const
}

export function getStopPointMetaCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>['error'], null>,
>(options?: Parameters<typeof client.StopPoint.Meta.Categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointMetaCategoriesQueryKey>
  >({
    queryKey: getStopPointMetaCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointMetaCategoriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StopPoint.Meta.Categories.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopPointMetaCategoriesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointMetaModesQueryKey() {
  return ['StopPoint', '/StopPoint/Meta/Modes'] as const
}

export function getStopPointMetaModesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>['error'], null>,
>(options?: Parameters<typeof client.StopPoint.Meta.Modes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointMetaModesQueryKey>
  >({
    queryKey: getStopPointMetaModesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Meta.Modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointMetaModes<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointMetaModesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StopPoint.Meta.Modes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopPointMetaModesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointMetaStopTypesQueryKey() {
  return ['StopPoint', '/StopPoint/Meta/StopTypes'] as const
}

export function getStopPointMetaStopTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.StopPoint.Meta.StopTypes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointMetaStopTypesQueryKey>
  >({
    queryKey: getStopPointMetaStopTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Meta.StopTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointMetaStopTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointMetaStopTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StopPoint.Meta.StopTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopPointMetaStopTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointModeModesQueryKey(
  params: Parameters<typeof client.StopPoint.Mode>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Mode/{modes}', params, keyArgs] as const
}

export function getStopPointModeModesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint.Mode>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointModeModesQueryKey>
  >({
    queryKey: getStopPointModeModesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Mode(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointModeModes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointModeModesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointModeModesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointModeModesDisruptionQueryKey(
  params: Parameters<typeof client.StopPoint.Mode>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Mode/{modes}/Disruption', params, keyArgs] as const
}

export function getStopPointModeModesDisruptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint.Mode>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointModeModesDisruptionQueryKey>
  >({
    queryKey: getStopPointModeModesDisruptionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Mode(params).Disruption.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointModeModesDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint.Mode>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointModeModesDisruptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointModeModesDisruptionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointSearchQueryKey(
  options: Parameters<typeof client.StopPoint.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Search', keyArgs] as const
}

export function getStopPointSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Search.get>>['error'], null>,
>(options: Parameters<typeof client.StopPoint.Search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointSearchQueryKey>
  >({
    queryKey: getStopPointSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointSearch<
  TData = Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Search.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.StopPoint.Search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStopPointSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointSearchQueryQueryKey(
  params: Parameters<typeof client.StopPoint.Search>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Search/{query}', params, keyArgs] as const
}

export function getStopPointSearchQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint.Search>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointSearchQueryQueryKey>
  >({
    queryKey: getStopPointSearchQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Search(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointSearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint.Search>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointSearchQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Search>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointSearchQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointServiceTypesQueryKey(
  options: Parameters<typeof client.StopPoint.ServiceTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/ServiceTypes', keyArgs] as const
}

export function getStopPointServiceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>['error'], null>,
>(options: Parameters<typeof client.StopPoint.ServiceTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointServiceTypesQueryKey>
  >({
    queryKey: getStopPointServiceTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.ServiceTypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointServiceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointServiceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.StopPoint.ServiceTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStopPointServiceTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getStopPointSmsIdQueryKey(
  params: Parameters<typeof client.StopPoint.Sms>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Sms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Sms/{id}', params, keyArgs] as const
}

export function getStopPointSmsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint.Sms>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Sms>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointSmsIdQueryKey>
  >({
    queryKey: getStopPointSmsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Sms(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint.Sms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointSmsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Sms>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopPointSmsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStopPointTypeTypesQueryKey(params: Parameters<typeof client.StopPoint.Type>[0]) {
  return ['StopPoint', '/StopPoint/Type/{types}', params] as const
}

export function getStopPointTypeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint.Type>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint.Type>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointTypeTypesQueryKey>
  >({
    queryKey: getStopPointTypeTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Type(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointTypeTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint.Type>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointTypeTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Type>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointTypeTypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointTypeTypesPagePageQueryKey(
  params: Parameters<typeof client.StopPoint.Type>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint.Type>['page']>[0],
) {
  return ['StopPoint', '/StopPoint/Type/{types}/page/{page}', params, params2] as const
}

export function getStopPointTypeTypesPagePageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint.Type>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint.Type>['page']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointTypeTypesPagePageQueryKey>
  >({
    queryKey: getStopPointTypeTypesPagePageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StopPoint.Type(params)
        .page(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointTypeTypesPagePage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint.Type>[0],
  params2: () => Parameters<ReturnType<typeof client.StopPoint.Type>['page']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointTypeTypesPagePageQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointTypeTypesPagePageQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdsQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{ids}', params, keyArgs] as const
}

export function getStopPointIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdsQueryKey>
  >({
    queryKey: getStopPointIdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopPointIdsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStopPointIdsDisruptionQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['Disruption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{ids}/Disruption', params, keyArgs] as const
}

export function getStopPointIdsDisruptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['Disruption']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdsDisruptionQueryKey>
  >({
    queryKey: getStopPointIdsDisruptionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .Disruption.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdsDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdsDisruptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['Disruption']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointIdsDisruptionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdArrivalDeparturesQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  options: Parameters<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/ArrivalDepartures', params, keyArgs] as const
}

export function getStopPointIdArrivalDeparturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options: Parameters<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdArrivalDeparturesQueryKey>
  >({
    queryKey: getStopPointIdArrivalDeparturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .ArrivalDepartures.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdArrivalDepartures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdArrivalDeparturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getStopPointIdArrivalDeparturesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdArrivalsQueryKey(params: Parameters<typeof client.StopPoint>[0]) {
  return ['StopPoint', '/StopPoint/{id}/Arrivals', params] as const
}

export function getStopPointIdArrivalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['Arrivals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdArrivalsQueryKey>
  >({
    queryKey: getStopPointIdArrivalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .Arrivals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdArrivals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdArrivalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['Arrivals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointIdArrivalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdCanReachOnLineLineIdQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint>['CanReachOnLine']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/CanReachOnLine/{lineId}', params, params2, keyArgs] as const
}

export function getStopPointIdCanReachOnLineLineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint>['CanReachOnLine']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdCanReachOnLineLineIdQueryKey>
  >({
    queryKey: getStopPointIdCanReachOnLineLineIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .CanReachOnLine(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdCanReachOnLineLineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  params2: () => Parameters<ReturnType<typeof client.StopPoint>['CanReachOnLine']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdCanReachOnLineLineIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointIdCanReachOnLineLineIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdCrowdingLineQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint>['Crowding']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/Crowding/{line}', params, params2, keyArgs] as const
}

export function getStopPointIdCrowdingLineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint>['Crowding']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdCrowdingLineQueryKey>
  >({
    queryKey: getStopPointIdCrowdingLineQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .Crowding(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdCrowdingLine<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  params2: () => Parameters<ReturnType<typeof client.StopPoint>['Crowding']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdCrowdingLineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getStopPointIdCrowdingLineQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdDirectionToToStopPointIdQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint>['DirectionTo']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'StopPoint',
    '/StopPoint/{id}/DirectionTo/{toStopPointId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getStopPointIdDirectionToToStopPointIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  params2: Parameters<ReturnType<typeof client.StopPoint>['DirectionTo']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdDirectionToToStopPointIdQueryKey>
  >({
    queryKey: getStopPointIdDirectionToToStopPointIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .DirectionTo(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdDirectionToToStopPointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  params2: () => Parameters<ReturnType<typeof client.StopPoint>['DirectionTo']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdDirectionToToStopPointIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointIdDirectionToToStopPointIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getStopPointIdRouteQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['Route']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/Route', params, keyArgs] as const
}

export function getStopPointIdRouteQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['Route']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdRouteQueryKey>
  >({
    queryKey: getStopPointIdRouteQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .Route.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdRouteQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['Route']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStopPointIdRouteQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getStopPointIdPlaceTypesQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
  options: Parameters<ReturnType<typeof client.StopPoint>['placeTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/placeTypes', params, keyArgs] as const
}

export function getStopPointIdPlaceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options: Parameters<ReturnType<typeof client.StopPoint>['placeTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointIdPlaceTypesQueryKey>
  >({
    queryKey: getStopPointIdPlaceTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .placeTypes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointIdPlaceTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointIdPlaceTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.StopPoint>['placeTypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getStopPointIdPlaceTypesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointStopPointIdCarParksQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
) {
  return ['StopPoint', '/StopPoint/{stopPointId}/CarParks', params] as const
}

export function getStopPointStopPointIdCarParksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['CarParks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointStopPointIdCarParksQueryKey>
  >({
    queryKey: getStopPointStopPointIdCarParksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .CarParks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointStopPointIdCarParks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointStopPointIdCarParksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['CarParks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointStopPointIdCarParksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getStopPointStopPointIdTaxiRanksQueryKey(
  params: Parameters<typeof client.StopPoint>[0],
) {
  return ['StopPoint', '/StopPoint/{stopPointId}/TaxiRanks', params] as const
}

export function getStopPointStopPointIdTaxiRanksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StopPoint>[0],
  options?: Parameters<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStopPointStopPointIdTaxiRanksQueryKey>
  >({
    queryKey: getStopPointStopPointIdTaxiRanksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StopPoint(params)
        .TaxiRanks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createStopPointStopPointIdTaxiRanks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.StopPoint>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStopPointStopPointIdTaxiRanksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getStopPointStopPointIdTaxiRanksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
  params: Parameters<typeof client.TravelTimes.compareOverlay>[0],
  params2: Parameters<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
    >['pinlocation']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
      >['pinlocation']
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
        >['pinlocation']
      >
    >['dimensions']
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'TravelTimes',
    '/TravelTimes/compareOverlay/{z}/mapcenter/{mapCenterLat}/{mapCenterLon}/pinlocation/{pinLat}/{pinLon}/dimensions/{width}/{height}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    params7,
    keyArgs,
  ] as const
}

export function getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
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
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.TravelTimes.compareOverlay>[0],
  params2: Parameters<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
    >['pinlocation']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
      >['pinlocation']
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
        >['pinlocation']
      >
    >['dimensions']
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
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
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
                  >['pinlocation']
                >
              >['dimensions']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey
    >
  >({
    queryKey:
      getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        params7,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.TravelTimes.compareOverlay(params)
        .mapcenter(params2)(params3)
        .pinlocation(params4)(params5)
        .dimensions(params6)(params7)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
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
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.TravelTimes.compareOverlay>[0],
  params2: () => Parameters<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
    >['pinlocation']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
      >['pinlocation']
    >
  >[0],
  params6: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
        >['pinlocation']
      >
    >['dimensions']
  >[0],
  params7: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<
                        ReturnType<
                          ReturnType<
                            ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']
                          >
                        >['pinlocation']
                      >
                    >['dimensions']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
              >['pinlocation']
            >
          >['dimensions']
        >
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), params6(), params7(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
  params: Parameters<typeof client.TravelTimes.overlay>[0],
  params2: Parameters<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
    >['pinlocation']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
      >['pinlocation']
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
        >['pinlocation']
      >
    >['dimensions']
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'TravelTimes',
    '/TravelTimes/overlay/{z}/mapcenter/{mapCenterLat}/{mapCenterLon}/pinlocation/{pinLat}/{pinLon}/dimensions/{width}/{height}',
    params,
    params2,
    params3,
    params4,
    params5,
    params6,
    params7,
    keyArgs,
  ] as const
}

export function getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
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
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.TravelTimes.overlay>[0],
  params2: Parameters<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>>[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
    >['pinlocation']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
      >['pinlocation']
    >
  >[0],
  params6: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
        >['pinlocation']
      >
    >['dimensions']
  >[0],
  params7: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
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
                ReturnType<
                  ReturnType<
                    ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
                  >['pinlocation']
                >
              >['dimensions']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey
    >
  >({
    queryKey:
      getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        params7,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.TravelTimes.overlay(params)
        .mapcenter(params2)(params3)
        .pinlocation(params4)(params5)
        .dimensions(params6)(params7)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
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
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
                >['pinlocation']
              >
            >['dimensions']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.TravelTimes.overlay>[0],
  params2: () => Parameters<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
    >['pinlocation']
  >[0],
  params5: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
      >['pinlocation']
    >
  >[0],
  params6: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
        >['pinlocation']
      >
    >['dimensions']
  >[0],
  params7: () => Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<
                        ReturnType<
                          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
                        >['pinlocation']
                      >
                    >['dimensions']
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
              >['pinlocation']
            >
          >['dimensions']
        >
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), params4(), params5(), params6(), params7(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getVehicleIdsArrivalsQueryKey(params: Parameters<typeof client.Vehicle>[0]) {
  return ['Vehicle', '/Vehicle/{ids}/Arrivals', params] as const
}

export function getVehicleIdsArrivalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Vehicle>[0],
  options?: Parameters<ReturnType<typeof client.Vehicle>['Arrivals']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehicleIdsArrivalsQueryKey>
  >({
    queryKey: getVehicleIdsArrivalsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Vehicle(params)
        .Arrivals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVehicleIdsArrivals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Vehicle>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVehicleIdsArrivalsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Vehicle>['Arrivals']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVehicleIdsArrivalsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
