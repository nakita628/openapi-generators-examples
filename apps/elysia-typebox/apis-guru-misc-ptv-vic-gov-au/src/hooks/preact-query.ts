import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/departures/route_type/{route_type}/stop/{stop_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey>
  >({
    queryKey: getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.departures
        .route_type(params)
        .stop(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DeparturesRouteTypeRouteTypeStopStopId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DeparturesRouteTypeRouteTypeStopStopIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DeparturesRouteTypeRouteTypeStopStopId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DeparturesRouteTypeRouteTypeStopStopIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/departures/route_type/{route_type}/stop/{stop_id}/route/{route_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey>
  >({
    queryKey: getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.departures
        .route_type(params)
        .stop(params2)
        .route(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.departures.route_type>[0],
  params2: Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DirectionsRouteRouteIdQueryKey(
  params: Parameters<typeof client.v3.directions.route>[0],
  options?: Parameters<ReturnType<typeof client.v3.directions.route>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/directions/route/{route_id}', params, keyArgs] as const
}

export function getV3DirectionsRouteRouteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions.route>[0],
  options?: Parameters<ReturnType<typeof client.v3.directions.route>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DirectionsRouteRouteIdQueryKey>
  >({
    queryKey: getV3DirectionsRouteRouteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.directions
        .route(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DirectionsRouteRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions.route>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DirectionsRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.directions.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DirectionsRouteRouteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DirectionsRouteRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions.route>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DirectionsRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.directions.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DirectionsRouteRouteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DirectionsDirectionIdQueryKey(
  params: Parameters<typeof client.v3.directions>[0],
  options?: Parameters<ReturnType<typeof client.v3.directions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/directions/{direction_id}', params, keyArgs] as const
}

export function getV3DirectionsDirectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions>[0],
  options?: Parameters<ReturnType<typeof client.v3.directions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DirectionsDirectionIdQueryKey>
  >({
    queryKey: getV3DirectionsDirectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .directions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DirectionsDirectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DirectionsDirectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.directions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DirectionsDirectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DirectionsDirectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DirectionsDirectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.directions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DirectionsDirectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey(
  params: Parameters<typeof client.v3.directions>[0],
  params2: Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/directions/{direction_id}/route_type/{route_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3DirectionsDirectionIdRouteTypeRouteTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions>[0],
  params2: Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey>
  >({
    queryKey: getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .directions(params)
        .route_type(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DirectionsDirectionIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions>[0],
  params2: Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DirectionsDirectionIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DirectionsDirectionIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.directions>[0],
  params2: Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DirectionsDirectionIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DisruptionsQueryKey(
  options?: Parameters<typeof client.v3.disruptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions', keyArgs] as const
}

export function getV3DisruptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.disruptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3DisruptionsQueryKey>
  >({
    queryKey: getV3DisruptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.disruptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Disruptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.disruptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3DisruptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Disruptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.disruptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3DisruptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3DisruptionsModesQueryKey(
  options?: Parameters<typeof client.v3.disruptions.modes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/modes', keyArgs] as const
}

export function getV3DisruptionsModesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.disruptions.modes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3DisruptionsModesQueryKey>
  >({
    queryKey: getV3DisruptionsModesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.disruptions.modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3DisruptionsModes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsModesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.disruptions.modes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3DisruptionsModesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3DisruptionsModes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsModesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.disruptions.modes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3DisruptionsModesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3DisruptionsRouteRouteIdQueryKey(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  options?: Parameters<ReturnType<typeof client.v3.disruptions.route>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/route/{route_id}', params, keyArgs] as const
}

export function getV3DisruptionsRouteRouteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  options?: Parameters<ReturnType<typeof client.v3.disruptions.route>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DisruptionsRouteRouteIdQueryKey>
  >({
    queryKey: getV3DisruptionsRouteRouteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.disruptions
        .route(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DisruptionsRouteRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.disruptions.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DisruptionsRouteRouteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DisruptionsRouteRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.disruptions.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DisruptionsRouteRouteIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DisruptionsRouteRouteIdStopStopIdQueryKey(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/disruptions/route/{route_id}/stop/{stop_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3DisruptionsRouteRouteIdStopStopIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DisruptionsRouteRouteIdStopStopIdQueryKey>
  >({
    queryKey: getV3DisruptionsRouteRouteIdStopStopIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.disruptions
        .route(params)
        .stop(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DisruptionsRouteRouteIdStopStopId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsRouteRouteIdStopStopIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DisruptionsRouteRouteIdStopStopIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DisruptionsRouteRouteIdStopStopId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsRouteRouteIdStopStopIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DisruptionsRouteRouteIdStopStopIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DisruptionsStopStopIdQueryKey(
  params: Parameters<typeof client.v3.disruptions.stop>[0],
  options?: Parameters<ReturnType<typeof client.v3.disruptions.stop>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/stop/{stop_id}', params, keyArgs] as const
}

export function getV3DisruptionsStopStopIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.stop>[0],
  options?: Parameters<ReturnType<typeof client.v3.disruptions.stop>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DisruptionsStopStopIdQueryKey>
  >({
    queryKey: getV3DisruptionsStopStopIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.disruptions
        .stop(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DisruptionsStopStopId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.stop>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsStopStopIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.disruptions.stop>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DisruptionsStopStopIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DisruptionsStopStopId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions.stop>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsStopStopIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.disruptions.stop>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DisruptionsStopStopIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3DisruptionsDisruptionIdQueryKey(
  params: Parameters<typeof client.v3.disruptions>[0],
  options?: Parameters<ReturnType<typeof client.v3.disruptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/{disruption_id}', params, keyArgs] as const
}

export function getV3DisruptionsDisruptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions>[0],
  options?: Parameters<ReturnType<typeof client.v3.disruptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3DisruptionsDisruptionIdQueryKey>
  >({
    queryKey: getV3DisruptionsDisruptionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .disruptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3DisruptionsDisruptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsDisruptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.disruptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3DisruptionsDisruptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3DisruptionsDisruptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.disruptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3DisruptionsDisruptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.disruptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3DisruptionsDisruptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey(
  params: Parameters<typeof client.v3.fare_estimate.min_zone>[0],
  params2: Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/fare_estimate/min_zone/{minZone}/max_zone/{maxZone}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.fare_estimate.min_zone>[0],
  params2: Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey>
  >({
    queryKey: getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.fare_estimate
        .min_zone(params)
        .max_zone(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3FareEstimateMinZoneMinZoneMaxZoneMaxZone<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.fare_estimate.min_zone>[0],
  params2: Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3FareEstimateMinZoneMinZoneMaxZoneMaxZone<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.fare_estimate.min_zone>[0],
  params2: Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3OutletsQueryKey(options?: Parameters<typeof client.v3.outlets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/outlets', keyArgs] as const
}

export function getV3OutletsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.outlets.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.outlets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3OutletsQueryKey>
  >({
    queryKey: getV3OutletsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.outlets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Outlets<
  TData = Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.outlets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3OutletsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.outlets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3OutletsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Outlets<
  TData = Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.outlets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3OutletsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.outlets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3OutletsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3PatternRunRunRefRouteTypeRouteTypeQueryKey(
  params: Parameters<typeof client.v3.pattern.run>[0],
  params2: Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/pattern/run/{run_ref}/route_type/{route_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3PatternRunRunRefRouteTypeRouteTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.pattern.run>[0],
  params2: Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3PatternRunRunRefRouteTypeRouteTypeQueryKey>
  >({
    queryKey: getV3PatternRunRunRefRouteTypeRouteTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.pattern
        .run(params)
        .route_type(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3PatternRunRunRefRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.pattern.run>[0],
  params2: Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PatternRunRunRefRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3PatternRunRunRefRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3PatternRunRunRefRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.pattern.run>[0],
  params2: Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3PatternRunRunRefRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3PatternRunRunRefRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3RouteTypesQueryKey(options?: Parameters<typeof client.v3.route_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/route_types', keyArgs] as const
}

export function getV3RouteTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.route_types.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.route_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3RouteTypesQueryKey>
  >({
    queryKey: getV3RouteTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.route_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3RouteTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.route_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3RouteTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.route_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3RouteTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3RouteTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.route_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3RouteTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.route_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3RouteTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3RoutesQueryKey(options?: Parameters<typeof client.v3.routes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/routes', keyArgs] as const
}

export function getV3RoutesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.routes.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.routes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3RoutesQueryKey>
  >({
    queryKey: getV3RoutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Routes<
  TData = Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3RoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3RoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Routes<
  TData = Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3RoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3RoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3RoutesRouteIdQueryKey(
  params: Parameters<typeof client.v3.routes>[0],
  options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/routes/{route_id}', params, keyArgs] as const
}

export function getV3RoutesRouteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.routes>[0],
  options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3RoutesRouteIdQueryKey>
  >({
    queryKey: getV3RoutesRouteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .routes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3RoutesRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.routes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RoutesRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3RoutesRouteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3RoutesRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.routes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RoutesRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3RoutesRouteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3RunsRouteRouteIdQueryKey(
  params: Parameters<typeof client.v3.runs.route>[0],
  options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/runs/route/{route_id}', params, keyArgs] as const
}

export function getV3RunsRouteRouteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs.route>[0],
  options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3RunsRouteRouteIdQueryKey>
  >({
    queryKey: getV3RunsRouteRouteIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.runs
        .route(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3RunsRouteRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs.route>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3RunsRouteRouteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3RunsRouteRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs.route>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRouteRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3RunsRouteRouteIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey(
  params: Parameters<typeof client.v3.runs.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/runs/route/{route_id}/route_type/{route_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3RunsRouteRouteIdRouteTypeRouteTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey>
  >({
    queryKey: getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.runs
        .route(params)
        .route_type(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3RunsRouteRouteIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3RunsRouteRouteIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3RunsRouteRouteIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3RunsRouteRouteIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3RunsRunRefQueryKey(
  params: Parameters<typeof client.v3.runs>[0],
  options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/runs/{run_ref}', params, keyArgs] as const
}

export function getV3RunsRunRefQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.runs>[0],
  options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3RunsRunRefQueryKey>
  >({
    queryKey: getV3RunsRunRefQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .runs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3RunsRunRef<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.runs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRunRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV3RunsRunRefQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3RunsRunRef<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.runs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRunRefQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV3RunsRunRefQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3RunsRunRefRouteTypeRouteTypeQueryKey(
  params: Parameters<typeof client.v3.runs>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/runs/{run_ref}/route_type/{route_type}', params, params2, keyArgs] as const
}

export function getV3RunsRunRefRouteTypeRouteTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3RunsRunRefRouteTypeRouteTypeQueryKey>
  >({
    queryKey: getV3RunsRunRefRouteTypeRouteTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .runs(params)
        .route_type(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3RunsRunRefRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRunRefRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV3RunsRunRefRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3RunsRunRefRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.runs>[0],
  params2: Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3RunsRunRefRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV3RunsRunRefRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3SearchSearchTermQueryKey(
  params: Parameters<typeof client.v3.search>[0],
  options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/{search_term}', params, keyArgs] as const
}

export function getV3SearchSearchTermQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.search>[0],
  options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3SearchSearchTermQueryKey>
  >({
    queryKey: getV3SearchSearchTermQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .search(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3SearchSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.search>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SearchSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3SearchSearchTermQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3SearchSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.search>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3SearchSearchTermQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3SearchSearchTermQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey(
  params: Parameters<typeof client.v3.stops.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/stops/route/{route_id}/route_type/{route_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV3StopsRouteRouteIdRouteTypeRouteTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stops.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey>
  >({
    queryKey: getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.stops
        .route(params)
        .route_type(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3StopsRouteRouteIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stops.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3StopsRouteRouteIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3StopsRouteRouteIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stops.route>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3StopsRouteRouteIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3StopsStopIdRouteTypeRouteTypeQueryKey(
  params: Parameters<typeof client.v3.stops>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/stops/{stop_id}/route_type/{route_type}', params, params2, keyArgs] as const
}

export function getV3StopsStopIdRouteTypeRouteTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stops>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3StopsStopIdRouteTypeRouteTypeQueryKey>
  >({
    queryKey: getV3StopsStopIdRouteTypeRouteTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3
        .stops(params)
        .route_type(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3StopsStopIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stops>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StopsStopIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV3StopsStopIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3StopsStopIdRouteTypeRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.stops>[0],
  params2: Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3StopsStopIdRouteTypeRouteTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3StopsStopIdRouteTypeRouteTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
