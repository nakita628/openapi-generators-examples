import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAccidentStatsYearQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.AccidentStats>[0]>,
) {
  return ['AccidentStats', '/AccidentStats/{year}', toValue(params)] as const
}

export function getAccidentStatsYearQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.AccidentStats>[0]>,
  options?: Parameters<ReturnType<typeof client.AccidentStats>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccidentStatsYearQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .AccidentStats(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccidentStatsYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.AccidentStats>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.AccidentStats>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccidentStatsYearQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.AccidentStats>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccidentStatsYearQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .AccidentStats(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAirQualityQueryKey() {
  return ['AirQuality', '/AirQuality'] as const
}

export function getAirQualityQueryOptions(options?: Parameters<typeof client.AirQuality.get>[0]) {
  return {
    queryKey: getAirQualityQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.AirQuality.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAirQuality<
  TData = Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.AirQuality.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.AirQuality.get>>, { error: null }>['data'],
          ReturnType<typeof getAirQualityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.AirQuality.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAirQualityQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.AirQuality.get({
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

export function getBikePointQueryKey() {
  return ['BikePoint', '/BikePoint'] as const
}

export function getBikePointQueryOptions(options?: Parameters<typeof client.BikePoint.get>[0]) {
  return {
    queryKey: getBikePointQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BikePoint.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBikePoint<
  TData = Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BikePoint.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BikePoint.get>>, { error: null }>['data'],
          ReturnType<typeof getBikePointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.BikePoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBikePointQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BikePoint.get({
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

export function getBikePointSearchQueryKey(
  options: Parameters<typeof client.BikePoint.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['BikePoint', '/BikePoint/Search', keyArgs] as const
}

export function getBikePointSearchQueryOptions(
  options: Parameters<typeof client.BikePoint.Search.get>[0],
) {
  return {
    queryKey: getBikePointSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.BikePoint.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBikePointSearch<
  TData = Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.BikePoint.Search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.BikePoint.Search.get>>, { error: null }>['data'],
          ReturnType<typeof getBikePointSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.BikePoint.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBikePointSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.BikePoint.Search.get({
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

export function getBikePointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.BikePoint>[0]>,
) {
  return ['BikePoint', '/BikePoint/{id}', toValue(params)] as const
}

export function getBikePointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.BikePoint>[0]>,
  options?: Parameters<ReturnType<typeof client.BikePoint>['get']>[0],
) {
  return {
    queryKey: computed(() => getBikePointIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .BikePoint(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBikePointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.BikePoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.BikePoint>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBikePointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.BikePoint>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBikePointIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .BikePoint(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCabwiseSearchQueryKey(options: Parameters<typeof client.Cabwise.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Cabwise', '/Cabwise/search', keyArgs] as const
}

export function getCabwiseSearchQueryOptions(
  options: Parameters<typeof client.Cabwise.search.get>[0],
) {
  return {
    queryKey: getCabwiseSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Cabwise.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCabwiseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Cabwise.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Cabwise.search.get>>, { error: null }>['data'],
          ReturnType<typeof getCabwiseSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Cabwise.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCabwiseSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Cabwise.search.get({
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

export function getJourneyJourneyResultsFromToToQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Journey.JourneyResults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Journey.JourneyResults>['to']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Journey',
    '/Journey/JourneyResults/{from}/to/{to}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getJourneyJourneyResultsFromToToQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Journey.JourneyResults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Journey.JourneyResults>['to']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getJourneyJourneyResultsFromToToQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Journey.JourneyResults(toValue(params))
        .to(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJourneyJourneyResultsFromToTo<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Journey.JourneyResults>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Journey.JourneyResults>['to']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getJourneyJourneyResultsFromToToQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Journey.JourneyResults>['to']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getJourneyJourneyResultsFromToToQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Journey.JourneyResults(toValue(params))
          .to(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJourneyMetaModesQueryKey() {
  return ['Journey', '/Journey/Meta/Modes'] as const
}

export function getJourneyMetaModesQueryOptions(
  options?: Parameters<typeof client.Journey.Meta.Modes.get>[0],
) {
  return {
    queryKey: getJourneyMetaModesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Journey.Meta.Modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJourneyMetaModes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Journey.Meta.Modes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJourneyMetaModesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Journey.Meta.Modes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJourneyMetaModesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Journey.Meta.Modes.get({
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

export function getLineMetaDisruptionCategoriesQueryKey() {
  return ['Line', '/Line/Meta/DisruptionCategories'] as const
}

export function getLineMetaDisruptionCategoriesQueryOptions(
  options?: Parameters<typeof client.Line.Meta.DisruptionCategories.get>[0],
) {
  return {
    queryKey: getLineMetaDisruptionCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Meta.DisruptionCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineMetaDisruptionCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.DisruptionCategories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineMetaDisruptionCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.DisruptionCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLineMetaDisruptionCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Meta.DisruptionCategories.get({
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

export function getLineMetaModesQueryKey() {
  return ['Line', '/Line/Meta/Modes'] as const
}

export function getLineMetaModesQueryOptions(
  options?: Parameters<typeof client.Line.Meta.Modes.get>[0],
) {
  return {
    queryKey: getLineMetaModesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Meta.Modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineMetaModes<
  TData = Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Line.Meta.Modes.get>>, { error: null }>['data'],
          ReturnType<typeof getLineMetaModesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.Modes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLineMetaModesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Meta.Modes.get({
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

export function getLineMetaServiceTypesQueryKey() {
  return ['Line', '/Line/Meta/ServiceTypes'] as const
}

export function getLineMetaServiceTypesQueryOptions(
  options?: Parameters<typeof client.Line.Meta.ServiceTypes.get>[0],
) {
  return {
    queryKey: getLineMetaServiceTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Meta.ServiceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineMetaServiceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.ServiceTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineMetaServiceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.ServiceTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLineMetaServiceTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Meta.ServiceTypes.get({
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

export function getLineMetaSeverityQueryKey() {
  return ['Line', '/Line/Meta/Severity'] as const
}

export function getLineMetaSeverityQueryOptions(
  options?: Parameters<typeof client.Line.Meta.Severity.get>[0],
) {
  return {
    queryKey: getLineMetaSeverityQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Meta.Severity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineMetaSeverity<
  TData = Extract<
    Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Line.Meta.Severity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineMetaSeverityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Meta.Severity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLineMetaSeverityQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Meta.Severity.get({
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

export function getLineModeModesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
) {
  return ['Line', '/Line/Mode/{modes}', toValue(params)] as const
}

export function getLineModeModesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Mode>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineModeModesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Mode(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineModeModes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineModeModesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineModeModesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Mode(toValue(params)).get({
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

export function getLineModeModesDisruptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
) {
  return ['Line', '/Line/Mode/{modes}/Disruption', toValue(params)] as const
}

export function getLineModeModesDisruptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Disruption']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineModeModesDisruptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Mode(toValue(params)).Disruption.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineModeModesDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Disruption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineModeModesDisruptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['Disruption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineModeModesDisruptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Mode(toValue(params)).Disruption.get({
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

export function getLineModeModesRouteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Route']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Mode/{modes}/Route', toValue(params), keyArgs] as const
}

export function getLineModeModesRouteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Route']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineModeModesRouteQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Mode(toValue(params)).Route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineModeModesRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Route']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineModeModesRouteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['Route']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineModeModesRouteQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Mode(toValue(params)).Route.get({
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

export function getLineModeModesStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Mode/{modes}/Status', toValue(params), keyArgs] as const
}

export function getLineModeModesStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Mode>['Status']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineModeModesStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Mode(toValue(params)).Status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineModeModesStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Mode>['Status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineModeModesStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Mode>['Status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineModeModesStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Mode(toValue(params)).Status.get({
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

export function getLineRouteQueryKey(options?: Parameters<typeof client.Line.Route.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Route', keyArgs] as const
}

export function getLineRouteQueryOptions(options?: Parameters<typeof client.Line.Route.get>[0]) {
  return {
    queryKey: getLineRouteQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Route.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineRoute<
  TData = Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Line.Route.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Line.Route.get>>, { error: null }>['data'],
          ReturnType<typeof getLineRouteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Line.Route.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLineRouteQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Route.get({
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

export function getLineSearchQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Search>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/Search/{query}', toValue(params), keyArgs] as const
}

export function getLineSearchQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Search>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Search>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineSearchQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Search(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineSearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineSearchQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineSearchQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Search(toValue(params)).get({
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

export function getLineStatusSeverityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Status>[0]>,
) {
  return ['Line', '/Line/Status/{severity}', toValue(params)] as const
}

export function getLineStatusSeverityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Status>[0]>,
  options?: Parameters<ReturnType<typeof client.Line.Status>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineStatusSeverityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Line.Status(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLineStatusSeverity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line.Status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line.Status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineStatusSeverityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line.Status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineStatusSeverityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Line.Status(toValue(params)).get({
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

export function getLineIdsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>) {
  return ['Line', '/Line/{ids}', toValue(params)] as const
}

export function getLineIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdsArrivalsStopPointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Arrivals']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Line',
    '/Line/{ids}/Arrivals/{stopPointId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLineIdsArrivalsStopPointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Arrivals']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdsArrivalsStopPointIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Arrivals(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdsArrivalsStopPointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Arrivals']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdsArrivalsStopPointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Arrivals']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLineIdsArrivalsStopPointIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Arrivals(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdsDisruptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
) {
  return ['Line', '/Line/{ids}/Disruption', toValue(params)] as const
}

export function getLineIdsDisruptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['Disruption']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdsDisruptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Disruption.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdsDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Disruption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdsDisruptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['Disruption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineIdsDisruptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Disruption.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdsRouteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['Route']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{ids}/Route', toValue(params), keyArgs] as const
}

export function getLineIdsRouteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['Route']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdsRouteQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Route.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdsRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Route']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdsRouteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['Route']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineIdsRouteQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Route.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdsStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{ids}/Status', toValue(params), keyArgs] as const
}

export function getLineIdsStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['Status']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdsStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdsStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['Status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['Status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineIdsStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdsStatusStartDateToEndDateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Status']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Line',
    '/Line/{ids}/Status/{StartDate}/to/{EndDate}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getLineIdsStatusStartDateToEndDateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Status']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLineIdsStatusStartDateToEndDateQueryKey(params, params2, params3, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Status(toValue(params2))
        .to(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdsStatusStartDateToEndDate<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Status']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdsStatusStartDateToEndDateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Line>['Status']>['to']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLineIdsStatusStartDateToEndDateQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Status(toValue(params2))
          .to(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdRouteSequenceDirectionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Route']['Sequence']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Line',
    '/Line/{id}/Route/Sequence/{direction}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLineIdRouteSequenceDirectionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Route']['Sequence']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdRouteSequenceDirectionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Route.Sequence(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdRouteSequenceDirection<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Route']['Sequence']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdRouteSequenceDirectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Route']['Sequence']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLineIdRouteSequenceDirectionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Route.Sequence(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdStopPointsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['StopPoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Line', '/Line/{id}/StopPoints', toValue(params), keyArgs] as const
}

export function getLineIdStopPointsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: Parameters<ReturnType<typeof client.Line>['StopPoints']['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdStopPointsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .StopPoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdStopPoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Line>['StopPoints']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdStopPointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Line>['StopPoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineIdStopPointsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .StopPoints.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdTimetableFromStopPointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Timetable']>[0]>,
) {
  return [
    'Line',
    '/Line/{id}/Timetable/{fromStopPointId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLineIdTimetableFromStopPointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Timetable']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>[0],
) {
  return {
    queryKey: computed(() => getLineIdTimetableFromStopPointIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Timetable(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdTimetableFromStopPointId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Timetable']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdTimetableFromStopPointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLineIdTimetableFromStopPointIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Timetable(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Timetable']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>[0]
  >,
) {
  return [
    'Line',
    '/Line/{id}/Timetable/{fromStopPointId}/to/{toStopPointId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getLineIdTimetableFromStopPointIdToToStopPointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Timetable']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Line(toValue(params))
        .Timetable(toValue(params2))
        .to(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLineIdTimetableFromStopPointIdToToStopPointId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Line>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Line>['Timetable']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.Line>['Timetable']>['to']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLineIdTimetableFromStopPointIdToToStopPointIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Line(toValue(params))
          .Timetable(toValue(params2))
          .to(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getModeActiveServiceTypesQueryKey() {
  return ['Mode', '/Mode/ActiveServiceTypes'] as const
}

export function getModeActiveServiceTypesQueryOptions(
  options?: Parameters<typeof client.Mode.ActiveServiceTypes.get>[0],
) {
  return {
    queryKey: getModeActiveServiceTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Mode.ActiveServiceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModeActiveServiceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Mode.ActiveServiceTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModeActiveServiceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Mode.ActiveServiceTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModeActiveServiceTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Mode.ActiveServiceTypes.get({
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

export function getModeModeArrivalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Mode>['Arrivals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Mode', '/Mode/{mode}/Arrivals', toValue(params), keyArgs] as const
}

export function getModeModeArrivalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.Mode>['Arrivals']['get']>[0],
) {
  return {
    queryKey: computed(() => getModeModeArrivalsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Mode(toValue(params))
        .Arrivals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useModeModeArrivals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Mode>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getModeModeArrivalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Mode>['Arrivals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getModeModeArrivalsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Mode(toValue(params))
          .Arrivals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOccupancyBikePointsIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.BikePoints>[0]>,
) {
  return ['Occupancy', '/Occupancy/BikePoints/{ids}', toValue(params)] as const
}

export function getOccupancyBikePointsIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.BikePoints>[0]>,
  options?: Parameters<ReturnType<typeof client.Occupancy.BikePoints>['get']>[0],
) {
  return {
    queryKey: computed(() => getOccupancyBikePointsIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Occupancy.BikePoints(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupancyBikePointsIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.BikePoints>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.BikePoints>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOccupancyBikePointsIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Occupancy.BikePoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOccupancyBikePointsIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Occupancy.BikePoints(toValue(params)).get({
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

export function getOccupancyCarParkQueryKey() {
  return ['Occupancy', '/Occupancy/CarPark'] as const
}

export function getOccupancyCarParkQueryOptions(
  options?: Parameters<typeof client.Occupancy.CarPark.get>[0],
) {
  return {
    queryKey: getOccupancyCarParkQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Occupancy.CarPark.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupancyCarPark<
  TData = Extract<
    Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Occupancy.CarPark.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOccupancyCarParkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Occupancy.CarPark.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOccupancyCarParkQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Occupancy.CarPark.get({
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

export function getOccupancyCarParkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.CarPark>[0]>,
) {
  return ['Occupancy', '/Occupancy/CarPark/{id}', toValue(params)] as const
}

export function getOccupancyCarParkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.CarPark>[0]>,
  options?: Parameters<ReturnType<typeof client.Occupancy.CarPark>['get']>[0],
) {
  return {
    queryKey: computed(() => getOccupancyCarParkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Occupancy.CarPark(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupancyCarParkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.CarPark>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.CarPark>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOccupancyCarParkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Occupancy.CarPark>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOccupancyCarParkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Occupancy.CarPark(toValue(params)).get({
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

export function getOccupancyChargeConnectorQueryKey() {
  return ['Occupancy', '/Occupancy/ChargeConnector'] as const
}

export function getOccupancyChargeConnectorQueryOptions(
  options?: Parameters<typeof client.Occupancy.ChargeConnector.get>[0],
) {
  return {
    queryKey: getOccupancyChargeConnectorQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Occupancy.ChargeConnector.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupancyChargeConnector<
  TData = Extract<
    Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Occupancy.ChargeConnector.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOccupancyChargeConnectorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Occupancy.ChargeConnector.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOccupancyChargeConnectorQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Occupancy.ChargeConnector.get({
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

export function getOccupancyChargeConnectorIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.ChargeConnector>[0]>,
) {
  return ['Occupancy', '/Occupancy/ChargeConnector/{ids}', toValue(params)] as const
}

export function getOccupancyChargeConnectorIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.ChargeConnector>[0]>,
  options?: Parameters<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>[0],
) {
  return {
    queryKey: computed(() => getOccupancyChargeConnectorIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Occupancy.ChargeConnector(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOccupancyChargeConnectorIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Occupancy.ChargeConnector>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOccupancyChargeConnectorIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Occupancy.ChargeConnector>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOccupancyChargeConnectorIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Occupancy.ChargeConnector(toValue(params)).get({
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

export function getPlaceQueryKey(options?: Parameters<typeof client.Place.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place', keyArgs] as const
}

export function getPlaceQueryOptions(options?: Parameters<typeof client.Place.get>[0]) {
  return {
    queryKey: getPlaceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Place.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlace<
  TData = Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Place.get>>, { error: null }>['data'],
          ReturnType<typeof getPlaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Place.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Place.get({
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

export function getPlaceAddressStreetsPostcodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Place.Address.Streets>[0]>,
  options: Parameters<ReturnType<typeof client.Place.Address.Streets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/Address/Streets/{Postcode}', toValue(params), keyArgs] as const
}

export function getPlaceAddressStreetsPostcodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Place.Address.Streets>[0]>,
  options: Parameters<ReturnType<typeof client.Place.Address.Streets>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaceAddressStreetsPostcodeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Place.Address.Streets(toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceAddressStreetsPostcode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Place.Address.Streets>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place.Address.Streets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceAddressStreetsPostcodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.Place.Address.Streets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlaceAddressStreetsPostcodeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Place.Address.Streets(toValue(params)).get({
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

export function getPlaceMetaCategoriesQueryKey() {
  return ['Place', '/Place/Meta/Categories'] as const
}

export function getPlaceMetaCategoriesQueryOptions(
  options?: Parameters<typeof client.Place.Meta.Categories.get>[0],
) {
  return {
    queryKey: getPlaceMetaCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Place.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Place.Meta.Categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceMetaCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Place.Meta.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaceMetaCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Place.Meta.Categories.get({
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

export function getPlaceMetaPlaceTypesQueryKey() {
  return ['Place', '/Place/Meta/PlaceTypes'] as const
}

export function getPlaceMetaPlaceTypesQueryOptions(
  options?: Parameters<typeof client.Place.Meta.PlaceTypes.get>[0],
) {
  return {
    queryKey: getPlaceMetaPlaceTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Place.Meta.PlaceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceMetaPlaceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Place.Meta.PlaceTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceMetaPlaceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Place.Meta.PlaceTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaceMetaPlaceTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Place.Meta.PlaceTypes.get({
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

export function getPlaceSearchQueryKey(options: Parameters<typeof client.Place.Search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/Search', keyArgs] as const
}

export function getPlaceSearchQueryOptions(options: Parameters<typeof client.Place.Search.get>[0]) {
  return {
    queryKey: getPlaceSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Place.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceSearch<
  TData = Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Place.Search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Place.Search.get>>, { error: null }>['data'],
          ReturnType<typeof getPlaceSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Place.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPlaceSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Place.Search.get({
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

export function getPlaceTypeTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Place.Type>[0]>,
  options?: Parameters<ReturnType<typeof client.Place.Type>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/Type/{types}', toValue(params), keyArgs] as const
}

export function getPlaceTypeTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Place.Type>[0]>,
  options?: Parameters<ReturnType<typeof client.Place.Type>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaceTypeTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Place.Type(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceTypeTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Place.Type>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place.Type>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceTypeTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Place.Type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlaceTypeTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Place.Type(toValue(params)).get({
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

export function getPlaceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  options?: Parameters<ReturnType<typeof client.Place>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Place', '/Place/{id}', toValue(params), keyArgs] as const
}

export function getPlaceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  options?: Parameters<ReturnType<typeof client.Place>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Place(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Place>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Place>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPlaceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Place(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlaceTypeAtLatLonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Place>['At']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Place>['At']>>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'Place',
    '/Place/{type}/At/{Lat}/{Lon}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getPlaceTypeAtLatLonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Place>['At']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Place>['At']>>[0]>,
  options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getPlaceTypeAtLatLonQueryKey(params, params2, params3, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Place(toValue(params))
        .At(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceTypeAtLatLon<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Place>['At']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Place>['At']>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceTypeAtLatLonQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['At']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getPlaceTypeAtLatLonQueryKey(params, params2, params3, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Place(toValue(params))
          .At(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPlaceTypeOverlayZLatLonWidthHeightQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Place>['overlay']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Place>['overlay']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    keyArgs,
  ] as const
}

export function getPlaceTypeOverlayZLatLonWidthHeightQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Place>['overlay']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Place>['overlay']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getPlaceTypeOverlayZLatLonWidthHeightQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        params6,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Place(toValue(params))
        .overlay(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
          toValue(params6),
        )
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePlaceTypeOverlayZLatLonWidthHeight<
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
  params: MaybeRefOrGetter<Parameters<typeof client.Place>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Place>['overlay']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.Place>['overlay']>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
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
                    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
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
                    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>
                  >
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getPlaceTypeOverlayZLatLonWidthHeightQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.Place>['overlay']>>>>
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
        getPlaceTypeOverlayZLatLonWidthHeightQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Place(toValue(params))
          .overlay(toValue(params2))(toValue(params3))(toValue(params4))(toValue(params5))(
            toValue(params6),
          )
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoadQueryKey() {
  return ['Road', '/Road'] as const
}

export function getRoadQueryOptions(options?: Parameters<typeof client.Road.get>[0]) {
  return {
    queryKey: getRoadQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Road.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoad<
  TData = Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Road.get>>, { error: null }>['data'],
          ReturnType<typeof getRoadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Road.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoadQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Road.get({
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

export function getRoadMetaCategoriesQueryKey() {
  return ['Road', '/Road/Meta/Categories'] as const
}

export function getRoadMetaCategoriesQueryOptions(
  options?: Parameters<typeof client.Road.Meta.Categories.get>[0],
) {
  return {
    queryKey: getRoadMetaCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Road.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoadMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Road.Meta.Categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadMetaCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Road.Meta.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoadMetaCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Road.Meta.Categories.get({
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

export function getRoadMetaSeveritiesQueryKey() {
  return ['Road', '/Road/Meta/Severities'] as const
}

export function getRoadMetaSeveritiesQueryOptions(
  options?: Parameters<typeof client.Road.Meta.Severities.get>[0],
) {
  return {
    queryKey: getRoadMetaSeveritiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Road.Meta.Severities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoadMetaSeverities<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Road.Meta.Severities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadMetaSeveritiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Road.Meta.Severities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoadMetaSeveritiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Road.Meta.Severities.get({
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

export function getRoadAllDisruptionDisruptionIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Road.all.Disruption>[0]>,
  options?: Parameters<ReturnType<typeof client.Road.all.Disruption>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/all/Disruption/{disruptionIds}', toValue(params), keyArgs] as const
}

export function getRoadAllDisruptionDisruptionIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Road.all.Disruption>[0]>,
  options?: Parameters<ReturnType<typeof client.Road.all.Disruption>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoadAllDisruptionDisruptionIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Road.all
        .Disruption(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoadAllDisruptionDisruptionIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Road.all.Disruption>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road.all.Disruption>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadAllDisruptionDisruptionIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road.all.Disruption>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoadAllDisruptionDisruptionIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Road.all
          .Disruption(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoadAllStreetDisruptionQueryKey(
  options: Parameters<typeof client.Road.all.Street.Disruption.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/all/Street/Disruption', keyArgs] as const
}

export function getRoadAllStreetDisruptionQueryOptions(
  options: Parameters<typeof client.Road.all.Street.Disruption.get>[0],
) {
  return {
    queryKey: getRoadAllStreetDisruptionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Road.all.Street.Disruption.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRoadAllStreetDisruption<
  TData = Extract<
    Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Road.all.Street.Disruption.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadAllStreetDisruptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Road.all.Street.Disruption.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRoadAllStreetDisruptionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Road.all.Street.Disruption.get({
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

export function getRoadIdsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>) {
  return ['Road', '/Road/{ids}', toValue(params)] as const
}

export function getRoadIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: Parameters<ReturnType<typeof client.Road>['get']>[0],
) {
  return {
    queryKey: computed(() => getRoadIdsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Road(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoadIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoadIdsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Road(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoadIdsDisruptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: Parameters<ReturnType<typeof client.Road>['Disruption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/{ids}/Disruption', toValue(params), keyArgs] as const
}

export function getRoadIdsDisruptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: Parameters<ReturnType<typeof client.Road>['Disruption']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoadIdsDisruptionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Road(toValue(params))
        .Disruption.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoadIdsDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['Disruption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadIdsDisruptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road>['Disruption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoadIdsDisruptionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Road(toValue(params))
          .Disruption.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRoadIdsStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: Parameters<ReturnType<typeof client.Road>['Status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Road', '/Road/{ids}/Status', toValue(params), keyArgs] as const
}

export function getRoadIdsStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: Parameters<ReturnType<typeof client.Road>['Status']['get']>[0],
) {
  return {
    queryKey: computed(() => getRoadIdsStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Road(toValue(params))
        .Status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRoadIdsStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Road>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Road>['Status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRoadIdsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Road>['Status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRoadIdsStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Road(toValue(params))
          .Status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.Search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.Search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Search.get({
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

export function getSearchBusSchedulesQueryKey(
  options: Parameters<typeof client.Search.BusSchedules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Search', '/Search/BusSchedules', keyArgs] as const
}

export function getSearchBusSchedulesQueryOptions(
  options: Parameters<typeof client.Search.BusSchedules.get>[0],
) {
  return {
    queryKey: getSearchBusSchedulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Search.BusSchedules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchBusSchedules<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.BusSchedules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.BusSchedules.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.BusSchedules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Search.BusSchedules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchBusSchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Search.BusSchedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchBusSchedulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Search.BusSchedules.get({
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

export function getSearchMetaCategoriesQueryKey() {
  return ['Search', '/Search/Meta/Categories'] as const
}

export function getSearchMetaCategoriesQueryOptions(
  options?: Parameters<typeof client.Search.Meta.Categories.get>[0],
) {
  return {
    queryKey: getSearchMetaCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Search.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.Categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchMetaCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Search.Meta.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMetaCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Search.Meta.Categories.get({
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

export function getSearchMetaSearchProvidersQueryKey() {
  return ['Search', '/Search/Meta/SearchProviders'] as const
}

export function getSearchMetaSearchProvidersQueryOptions(
  options?: Parameters<typeof client.Search.Meta.SearchProviders.get>[0],
) {
  return {
    queryKey: getSearchMetaSearchProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Search.Meta.SearchProviders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMetaSearchProviders<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.SearchProviders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchMetaSearchProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Search.Meta.SearchProviders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMetaSearchProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Search.Meta.SearchProviders.get({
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

export function getSearchMetaSortsQueryKey() {
  return ['Search', '/Search/Meta/Sorts'] as const
}

export function getSearchMetaSortsQueryOptions(
  options?: Parameters<typeof client.Search.Meta.Sorts.get>[0],
) {
  return {
    queryKey: getSearchMetaSortsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Search.Meta.Sorts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearchMetaSorts<
  TData = Extract<
    Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.Search.Meta.Sorts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchMetaSortsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Search.Meta.Sorts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchMetaSortsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Search.Meta.Sorts.get({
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

export function getStopPointQueryKey(options: Parameters<typeof client.StopPoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint', keyArgs] as const
}

export function getStopPointQueryOptions(options: Parameters<typeof client.StopPoint.get>[0]) {
  return {
    queryKey: getStopPointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPoint<
  TData = Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.StopPoint.get>>, { error: null }>['data'],
          ReturnType<typeof getStopPointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.StopPoint.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopPointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.get({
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

export function getStopPointMetaCategoriesQueryKey() {
  return ['StopPoint', '/StopPoint/Meta/Categories'] as const
}

export function getStopPointMetaCategoriesQueryOptions(
  options?: Parameters<typeof client.StopPoint.Meta.Categories.get>[0],
) {
  return {
    queryKey: getStopPointMetaCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Meta.Categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointMetaCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.Categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointMetaCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StopPoint.Meta.Categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopPointMetaCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Meta.Categories.get({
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

export function getStopPointMetaModesQueryKey() {
  return ['StopPoint', '/StopPoint/Meta/Modes'] as const
}

export function getStopPointMetaModesQueryOptions(
  options?: Parameters<typeof client.StopPoint.Meta.Modes.get>[0],
) {
  return {
    queryKey: getStopPointMetaModesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Meta.Modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointMetaModes<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.Modes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointMetaModesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StopPoint.Meta.Modes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopPointMetaModesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Meta.Modes.get({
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

export function getStopPointMetaStopTypesQueryKey() {
  return ['StopPoint', '/StopPoint/Meta/StopTypes'] as const
}

export function getStopPointMetaStopTypesQueryOptions(
  options?: Parameters<typeof client.StopPoint.Meta.StopTypes.get>[0],
) {
  return {
    queryKey: getStopPointMetaStopTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Meta.StopTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointMetaStopTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.Meta.StopTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointMetaStopTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StopPoint.Meta.StopTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopPointMetaStopTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Meta.StopTypes.get({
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

export function getStopPointModeModesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Mode/{modes}', toValue(params), keyArgs] as const
}

export function getStopPointModeModesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointModeModesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Mode(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointModeModes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointModeModesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointModeModesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Mode(toValue(params)).get({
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

export function getStopPointModeModesDisruptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Mode/{modes}/Disruption', toValue(params), keyArgs] as const
}

export function getStopPointModeModesDisruptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Mode>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointModeModesDisruptionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Mode(toValue(params)).Disruption.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointModeModesDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Mode>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointModeModesDisruptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Mode>['Disruption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointModeModesDisruptionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Mode(toValue(params)).Disruption.get({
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

export function getStopPointSearchQueryKey(
  options: Parameters<typeof client.StopPoint.Search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Search', keyArgs] as const
}

export function getStopPointSearchQueryOptions(
  options: Parameters<typeof client.StopPoint.Search.get>[0],
) {
  return {
    queryKey: getStopPointSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointSearch<
  TData = Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.Search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.StopPoint.Search.get>>, { error: null }>['data'],
          ReturnType<typeof getStopPointSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.StopPoint.Search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopPointSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Search.get({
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

export function getStopPointSearchQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Search>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Search/{query}', toValue(params), keyArgs] as const
}

export function getStopPointSearchQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Search>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Search>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointSearchQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Search(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointSearchQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointSearchQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointSearchQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Search(toValue(params)).get({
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

export function getStopPointServiceTypesQueryKey(
  options: Parameters<typeof client.StopPoint.ServiceTypes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/ServiceTypes', keyArgs] as const
}

export function getStopPointServiceTypesQueryOptions(
  options: Parameters<typeof client.StopPoint.ServiceTypes.get>[0],
) {
  return {
    queryKey: getStopPointServiceTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.ServiceTypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointServiceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.StopPoint.ServiceTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointServiceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.StopPoint.ServiceTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStopPointServiceTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.ServiceTypes.get({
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

export function getStopPointSmsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Sms>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Sms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/Sms/{id}', toValue(params), keyArgs] as const
}

export function getStopPointSmsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Sms>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Sms>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointSmsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Sms(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointSmsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Sms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Sms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointSmsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Sms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointSmsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Sms(toValue(params)).get({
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

export function getStopPointTypeTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Type>[0]>,
) {
  return ['StopPoint', '/StopPoint/Type/{types}', toValue(params)] as const
}

export function getStopPointTypeTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Type>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint.Type>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointTypeTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Type(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointTypeTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Type>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint.Type>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointTypeTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint.Type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointTypeTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Type(toValue(params)).get({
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

export function getStopPointTypeTypesPagePageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Type>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint.Type>['page']>[0]>,
) {
  return [
    'StopPoint',
    '/StopPoint/Type/{types}/page/{page}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getStopPointTypeTypesPagePageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Type>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint.Type>['page']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointTypeTypesPagePageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.StopPoint.Type(toValue(params))
        .page(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointTypeTypesPagePage<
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
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint.Type>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint.Type>['page']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointTypeTypesPagePageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint.Type>['page']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointTypeTypesPagePageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.StopPoint.Type(toValue(params))
          .page(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{ids}', toValue(params), keyArgs] as const
}

export function getStopPointIdsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdsDisruptionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['Disruption']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{ids}/Disruption', toValue(params), keyArgs] as const
}

export function getStopPointIdsDisruptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['Disruption']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdsDisruptionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .Disruption.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdsDisruption<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Disruption']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdsDisruptionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['Disruption']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdsDisruptionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .Disruption.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdArrivalDeparturesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options: Parameters<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/ArrivalDepartures', toValue(params), keyArgs] as const
}

export function getStopPointIdArrivalDeparturesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options: Parameters<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdArrivalDeparturesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .ArrivalDepartures.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdArrivalDepartures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdArrivalDeparturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.StopPoint>['ArrivalDepartures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdArrivalDeparturesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .ArrivalDepartures.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdArrivalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
) {
  return ['StopPoint', '/StopPoint/{id}/Arrivals', toValue(params)] as const
}

export function getStopPointIdArrivalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['Arrivals']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdArrivalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .Arrivals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdArrivals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdArrivalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['Arrivals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdArrivalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .Arrivals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdCanReachOnLineLineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['CanReachOnLine']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'StopPoint',
    '/StopPoint/{id}/CanReachOnLine/{lineId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStopPointIdCanReachOnLineLineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['CanReachOnLine']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdCanReachOnLineLineIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .CanReachOnLine(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdCanReachOnLineLineId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['CanReachOnLine']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdCanReachOnLineLineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.StopPoint>['CanReachOnLine']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStopPointIdCanReachOnLineLineIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .CanReachOnLine(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdCrowdingLineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['Crowding']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'StopPoint',
    '/StopPoint/{id}/Crowding/{line}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStopPointIdCrowdingLineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['Crowding']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdCrowdingLineQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .Crowding(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdCrowdingLine<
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
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['Crowding']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdCrowdingLineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['Crowding']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdCrowdingLineQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .Crowding(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdDirectionToToStopPointIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['DirectionTo']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'StopPoint',
    '/StopPoint/{id}/DirectionTo/{toStopPointId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getStopPointIdDirectionToToStopPointIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['DirectionTo']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getStopPointIdDirectionToToStopPointIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .DirectionTo(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdDirectionToToStopPointId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.StopPoint>['DirectionTo']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdDirectionToToStopPointIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.StopPoint>['DirectionTo']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getStopPointIdDirectionToToStopPointIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .DirectionTo(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdRouteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['Route']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/Route', toValue(params), keyArgs] as const
}

export function getStopPointIdRouteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['Route']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdRouteQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .Route.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdRoute<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['Route']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdRouteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['Route']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdRouteQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .Route.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointIdPlaceTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options: Parameters<ReturnType<typeof client.StopPoint>['placeTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StopPoint', '/StopPoint/{id}/placeTypes', toValue(params), keyArgs] as const
}

export function getStopPointIdPlaceTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options: Parameters<ReturnType<typeof client.StopPoint>['placeTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointIdPlaceTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .placeTypes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointIdPlaceTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['placeTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointIdPlaceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.StopPoint>['placeTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointIdPlaceTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .placeTypes.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointStopPointIdCarParksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
) {
  return ['StopPoint', '/StopPoint/{stopPointId}/CarParks', toValue(params)] as const
}

export function getStopPointStopPointIdCarParksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['CarParks']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointStopPointIdCarParksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .CarParks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointStopPointIdCarParks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['CarParks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointStopPointIdCarParksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['CarParks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointStopPointIdCarParksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .CarParks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStopPointStopPointIdTaxiRanksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
) {
  return ['StopPoint', '/StopPoint/{stopPointId}/TaxiRanks', toValue(params)] as const
}

export function getStopPointStopPointIdTaxiRanksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: Parameters<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>[0],
) {
  return {
    queryKey: computed(() => getStopPointStopPointIdTaxiRanksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .StopPoint(toValue(params))
        .TaxiRanks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStopPointStopPointIdTaxiRanks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.StopPoint>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStopPointStopPointIdTaxiRanksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StopPoint>['TaxiRanks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStopPointStopPointIdTaxiRanksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .StopPoint(toValue(params))
          .TaxiRanks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.TravelTimes.compareOverlay>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
      >['pinlocation']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
        >['pinlocation']
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    toValue(params7),
    keyArgs,
  ] as const
}

export function getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.TravelTimes.compareOverlay>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
      >['pinlocation']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
        >['pinlocation']
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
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
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.TravelTimes.compareOverlay(toValue(params))
        .mapcenter(toValue(params2))(toValue(params3))
        .pinlocation(toValue(params4))(toValue(params5))
        .dimensions(toValue(params6))(toValue(params7))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight<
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
  params: MaybeRefOrGetter<Parameters<typeof client.TravelTimes.compareOverlay>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
      >['pinlocation']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
        >['pinlocation']
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.compareOverlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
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
          ReturnType<
            typeof getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          params7,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.TravelTimes.compareOverlay(toValue(params))
          .mapcenter(toValue(params2))(toValue(params3))
          .pinlocation(toValue(params4))(toValue(params5))
          .dimensions(toValue(params6))(toValue(params7))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.TravelTimes.overlay>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
      >['pinlocation']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
        >['pinlocation']
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    toValue(params6),
    toValue(params7),
    keyArgs,
  ] as const
}

export function getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.TravelTimes.overlay>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
      >['pinlocation']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
        >['pinlocation']
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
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
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.TravelTimes.overlay(toValue(params))
        .mapcenter(toValue(params2))(toValue(params3))
        .pinlocation(toValue(params4))(toValue(params5))
        .dimensions(toValue(params6))(toValue(params7))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight<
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
  params: MaybeRefOrGetter<Parameters<typeof client.TravelTimes.overlay>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
      >['pinlocation']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
        >['pinlocation']
      >
    >[0]
  >,
  params6: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
          >['pinlocation']
        >
      >['dimensions']
    >[0]
  >,
  params7: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.TravelTimes.overlay>['mapcenter']>
            >['pinlocation']
          >
        >['dimensions']
      >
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
          ReturnType<
            typeof getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey
          >
        >,
        { queryKey: unknown }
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeightQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          params6,
          params7,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.TravelTimes.overlay(toValue(params))
          .mapcenter(toValue(params2))(toValue(params3))
          .pinlocation(toValue(params4))(toValue(params5))
          .dimensions(toValue(params6))(toValue(params7))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVehicleIdsArrivalsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Vehicle>[0]>,
) {
  return ['Vehicle', '/Vehicle/{ids}/Arrivals', toValue(params)] as const
}

export function getVehicleIdsArrivalsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Vehicle>[0]>,
  options?: Parameters<ReturnType<typeof client.Vehicle>['Arrivals']['get']>[0],
) {
  return {
    queryKey: computed(() => getVehicleIdsArrivalsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Vehicle(toValue(params))
        .Arrivals.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVehicleIdsArrivals<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Vehicle>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Vehicle>['Arrivals']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehicleIdsArrivalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Vehicle>['Arrivals']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVehicleIdsArrivalsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Vehicle(toValue(params))
          .Arrivals.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
