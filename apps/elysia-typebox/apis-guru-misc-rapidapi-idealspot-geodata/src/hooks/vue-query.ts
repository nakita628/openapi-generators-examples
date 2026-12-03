import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getGeometriesKey() {
  return ['geometries'] as const
}

export function getTrafficKey() {
  return ['traffic'] as const
}

export function getDataInsightsQueryKey() {
  return ['data', '/data/insights'] as const
}

export function getDataInsightsQueryOptions(
  options: Parameters<typeof client.data.insights.get>[0],
) {
  return {
    queryKey: getDataInsightsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.insights.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataInsights<
  TData = Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
          ReturnType<typeof getDataInsightsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.insights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataInsightsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.insights.get({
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

export function getDataInsightsInsightIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.insights>[0]>,
) {
  return ['data', '/data/insights/{insight_id:}', toValue(params)] as const
}

export function getDataInsightsInsightIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.insights>[0]>,
  options: Parameters<ReturnType<typeof client.data.insights>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataInsightsInsightIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .insights(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataInsightsInsightId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data.insights>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataInsightsInsightIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.insights>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataInsightsInsightIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .insights(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataInsightsInsightIdQueryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.insights>[0]>,
  options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/insights/{insight_id:}/query', toValue(params), keyArgs] as const
}

export function getDataInsightsInsightIdQueryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.insights>[0]>,
  options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0],
) {
  return {
    queryKey: computed(() => getDataInsightsInsightIdQueryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .insights(toValue(params))
        .query.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataInsightsInsightIdQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data.insights>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataInsightsInsightIdQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataInsightsInsightIdQueryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .insights(toValue(params))
          .query.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGeometriesGeometryQueryKey(
  options: Parameters<typeof client.geometries.geometry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geometries', '/geometries/geometry', keyArgs] as const
}

export function getGeometriesGeometryQueryOptions(
  options: Parameters<typeof client.geometries.geometry.get>[0],
) {
  return {
    queryKey: getGeometriesGeometryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.geometries.geometry.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeometriesGeometry<
  TData = Extract<
    Awaited<ReturnType<typeof client.geometries.geometry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.geometries.geometry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.geometries.geometry.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeometriesGeometryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.geometries.geometry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeometriesGeometryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.geometries.geometry.get({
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

export function getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.geometries.regions.intersecting>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0]
  >,
) {
  return [
    'geometries',
    '/geometries/regions/intersecting/{latitude}/{longitude}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getGeometriesRegionsIntersectingLatitudeLongitudeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.geometries.regions.intersecting>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.geometries.regions
        .intersecting(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGeometriesRegionsIntersectingLatitudeLongitude<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.geometries.regions.intersecting>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.geometries.regions
          .intersecting(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrafficCountsSegmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.traffic.counts>[0]>,
) {
  return ['traffic', '/traffic/counts/{segment_id}', toValue(params)] as const
}

export function getTrafficCountsSegmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.traffic.counts>[0]>,
  options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0],
) {
  return {
    queryKey: computed(() => getTrafficCountsSegmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.traffic
        .counts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTrafficCountsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.traffic.counts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrafficCountsSegmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTrafficCountsSegmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.traffic
          .counts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTrafficRoadsNearestLatitudeLongitudeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.traffic.roads.nearest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'traffic',
    '/traffic/roads/nearest/{latitude}/{longitude}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTrafficRoadsNearestLatitudeLongitudeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.traffic.roads.nearest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTrafficRoadsNearestLatitudeLongitudeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.traffic.roads
        .nearest(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTrafficRoadsNearestLatitudeLongitude<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.traffic.roads.nearest>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTrafficRoadsNearestLatitudeLongitudeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTrafficRoadsNearestLatitudeLongitudeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.traffic.roads
          .nearest(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
