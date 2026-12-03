import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useDataInsights<
  TData = Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.insights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDataInsightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDataInsights<
  TData = Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDataInsightsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.insights.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDataInsightsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.data.insights>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataInsightsInsightIdQueryKey>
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
      ...getDataInsightsInsightIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataInsightsInsightId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataInsightsInsightIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.insights>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataInsightsInsightIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.data.insights>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataInsightsInsightIdQueryQueryKey>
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
      ...getDataInsightsInsightIdQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDataInsightsInsightIdQuery<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDataInsightsInsightIdQueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDataInsightsInsightIdQueryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function useGeometriesGeometry<
  TData = Extract<
    Awaited<ReturnType<typeof client.geometries.geometry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.geometries.geometry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeometriesGeometryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.geometries.geometry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGeometriesGeometryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGeometriesGeometry<
  TData = Extract<
    Awaited<ReturnType<typeof client.geometries.geometry.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.geometries.geometry.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeometriesGeometryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.geometries.geometry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGeometriesGeometryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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
  params: Parameters<typeof client.geometries.regions.intersecting>[0],
  params2: Parameters<ReturnType<typeof client.geometries.regions.intersecting>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey>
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
      ...getGeometriesRegionsIntersectingLatitudeLongitudeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGeometriesRegionsIntersectingLatitudeLongitude<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeometriesRegionsIntersectingLatitudeLongitudeQueryKey>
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
  return useSuspenseQuery(
    {
      ...getGeometriesRegionsIntersectingLatitudeLongitudeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.traffic.counts>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficCountsSegmentIdQueryKey>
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
      ...getTrafficCountsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrafficCountsSegmentId<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficCountsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTrafficCountsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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
  params: Parameters<typeof client.traffic.roads.nearest>[0],
  params2: Parameters<ReturnType<typeof client.traffic.roads.nearest>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficRoadsNearestLatitudeLongitudeQueryKey>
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
      ...getTrafficRoadsNearestLatitudeLongitudeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrafficRoadsNearestLatitudeLongitude<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrafficRoadsNearestLatitudeLongitudeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getTrafficRoadsNearestLatitudeLongitudeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
