import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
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

export function getGetDataInsightsKey() {
  return ['data', '/data/insights'] as const
}

export function useGetDataInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.insights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDataInsightsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.data.insights.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.data.insights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetDataInsightsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.data.insights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataInsightsInsightIdKey(params: Parameters<typeof client.data.insights>[0]) {
  return ['data', '/data/insights/{insight_id:}', params] as const
}

export function useGetDataInsightsInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.insights>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.data.insights>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataInsightsInsightIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.insights(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataInsightsInsightId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.insights>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.data.insights>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataInsightsInsightIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.insights(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataInsightsInsightIdQueryKey(
  params: Parameters<typeof client.data.insights>[0],
  options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/insights/{insight_id:}/query', params, keyArgs] as const
}

export function useGetDataInsightsInsightIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.insights>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataInsightsInsightIdQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.insights(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataInsightsInsightIdQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.data.insights>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.data.insights>['query']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataInsightsInsightIdQueryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.data.insights>['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.data.insights(params).query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeometriesGeometryKey(
  options: Parameters<typeof client.geometries.geometry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geometries', '/geometries/geometry', keyArgs] as const
}

export function useGetGeometriesGeometry<
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geometries.geometry.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.geometries.geometry.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeometriesGeometryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.geometries.geometry.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geometries.geometry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeometriesGeometry<
  TError = Exclude<Awaited<ReturnType<typeof client.geometries.geometry.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geometries.geometry.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.geometries.geometry.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeometriesGeometryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.geometries.geometry.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geometries.geometry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeometriesRegionsIntersectingLatitudeLongitudeKey(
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

export function useGetGeometriesRegionsIntersectingLatitudeLongitude<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeometriesRegionsIntersectingLatitudeLongitudeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geometries.regions
          .intersecting(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeometriesRegionsIntersectingLatitudeLongitude<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeometriesRegionsIntersectingLatitudeLongitudeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.geometries.regions.intersecting>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geometries.regions
          .intersecting(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrafficCountsSegmentIdKey(
  params: Parameters<typeof client.traffic.counts>[0],
) {
  return ['traffic', '/traffic/counts/{segment_id}', params] as const
}

export function useGetTrafficCountsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.traffic.counts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficCountsSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traffic.counts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficCountsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.traffic.counts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.traffic.counts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficCountsSegmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traffic.counts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traffic.counts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTrafficRoadsNearestLatitudeLongitudeKey(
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

export function useGetTrafficRoadsNearestLatitudeLongitude<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficRoadsNearestLatitudeLongitudeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traffic.roads
          .nearest(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrafficRoadsNearestLatitudeLongitude<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrafficRoadsNearestLatitudeLongitudeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.traffic.roads.nearest>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traffic.roads
          .nearest(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
