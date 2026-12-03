import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getDataInsightsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(options: Parameters<typeof client.data.insights.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDataInsightsQueryKey>
  >({
    queryKey: getDataInsightsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data.insights.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDataInsights<
  TData = Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDataInsightsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.insights.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDataInsightsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDataInsightsInsightIdQueryKey(
  params: Parameters<typeof client.data.insights>[0],
) {
  return ['data', '/data/insights/{insight_id:}', params] as const
}

export function getDataInsightsInsightIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.insights>[0],
  options: Parameters<ReturnType<typeof client.data.insights>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataInsightsInsightIdQueryKey>
  >({
    queryKey: getDataInsightsInsightIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .insights(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDataInsightsInsightId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.data.insights>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataInsightsInsightIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.insights>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataInsightsInsightIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDataInsightsInsightIdQueryQueryKey(
  params: Parameters<typeof client.data.insights>[0],
  options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/insights/{insight_id:}/query', params, keyArgs] as const
}

export function getDataInsightsInsightIdQueryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.insights>[0],
  options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDataInsightsInsightIdQueryQueryKey>
  >({
    queryKey: getDataInsightsInsightIdQueryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.data
        .insights(params)
        .query.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDataInsightsInsightIdQuery<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.data.insights>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDataInsightsInsightIdQueryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDataInsightsInsightIdQueryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getGeometriesGeometryQueryKey(
  options: Parameters<typeof client.geometries.geometry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geometries', '/geometries/geometry', keyArgs] as const
}

export function getGeometriesGeometryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.geometries.geometry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(options: Parameters<typeof client.geometries.geometry.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.geometries.geometry.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGeometriesGeometryQueryKey>
  >({
    queryKey: getGeometriesGeometryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geometries.geometry.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGeometriesGeometry<
  TData = Extract<
    Awaited<ReturnType<typeof client.geometries.geometry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.geometries.geometry.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGeometriesGeometryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.geometries.geometry.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGeometriesGeometryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey(
  params: Parameters<typeof client.geometries.regions.intersecting>[0],
  params2: Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0],
) {
  return [
    'geometries',
    '/geometries/regions/intersecting/{latitude}/{longitude}',
    params,
    params2,
  ] as const
}

export function getGeometriesRegionsIntersectingLatitudeLongitudeQueryOptions<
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
  params: Parameters<typeof client.geometries.regions.intersecting>[0],
  params2: Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey>
  >({
    queryKey: getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geometries.regions
        .intersecting(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createGeometriesRegionsIntersectingLatitudeLongitude<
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
  params: () => Parameters<typeof client.geometries.regions.intersecting>[0],
  params2: () => Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getGeometriesRegionsIntersectingLatitudeLongitudeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTrafficCountsSegmentIdQueryKey(
  params: Parameters<typeof client.traffic.counts>[0],
) {
  return ['traffic', '/traffic/counts/{segment_id}', params] as const
}

export function getTrafficCountsSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.traffic.counts>[0],
  options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficCountsSegmentIdQueryKey>
  >({
    queryKey: getTrafficCountsSegmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.traffic
        .counts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTrafficCountsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.traffic.counts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrafficCountsSegmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTrafficCountsSegmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTrafficRoadsNearestLatitudeLongitudeQueryKey(
  params: Parameters<typeof client.traffic.roads.nearest>[0],
  params2: Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'traffic',
    '/traffic/roads/nearest/{latitude}/{longitude}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTrafficRoadsNearestLatitudeLongitudeQueryOptions<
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
  params: Parameters<typeof client.traffic.roads.nearest>[0],
  params2: Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrafficRoadsNearestLatitudeLongitudeQueryKey>
  >({
    queryKey: getTrafficRoadsNearestLatitudeLongitudeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.traffic.roads
        .nearest(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTrafficRoadsNearestLatitudeLongitude<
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
  params: () => Parameters<typeof client.traffic.roads.nearest>[0],
  params2: () => Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrafficRoadsNearestLatitudeLongitudeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTrafficRoadsNearestLatitudeLongitudeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
