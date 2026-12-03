import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.departures.route_type>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/departures/route_type/{route_type}/stop/{stop_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.departures.route_type>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.departures
        .route_type(toValue(params))
        .stop(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.departures.route_type>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3DeparturesRouteTypeRouteTypeStopStopIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.departures
          .route_type(toValue(params))
          .stop(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.departures.route_type>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.departures.route_type>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.departures
        .route_type(toValue(params))
        .stop(toValue(params2))
        .route(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.departures.route_type>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.departures.route_type>['stop']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.v3.departures.route_type>['stop']>['route']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.departures
          .route_type(toValue(params))
          .stop(toValue(params2))
          .route(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DirectionsRouteRouteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions.route>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.directions.route>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/directions/route/{route_id}', toValue(params), keyArgs] as const
}

export function getV3DirectionsRouteRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions.route>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.directions.route>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3DirectionsRouteRouteIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.directions
        .route(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions.route>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.directions.route>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DirectionsRouteRouteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3DirectionsRouteRouteIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.directions
          .route(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DirectionsDirectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.directions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/directions/{direction_id}', toValue(params), keyArgs] as const
}

export function getV3DirectionsDirectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.directions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3DirectionsDirectionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .directions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.directions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DirectionsDirectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3DirectionsDirectionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .directions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/directions/{direction_id}/route_type/{route_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3DirectionsDirectionIdRouteTypeRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .directions(toValue(params))
        .route_type(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.directions>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.directions>['route_type']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.directions>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3DirectionsDirectionIdRouteTypeRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .directions(toValue(params))
          .route_type(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getV3DisruptionsQueryOptions(
  options?: Parameters<typeof client.v3.disruptions.get>[0],
) {
  return {
    queryKey: getV3DisruptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.disruptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Disruptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.disruptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.disruptions.get>>, { error: null }>['data'],
          ReturnType<typeof getV3DisruptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.disruptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3DisruptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.disruptions.get({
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

export function getV3DisruptionsModesQueryKey(
  options?: Parameters<typeof client.v3.disruptions.modes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/modes', keyArgs] as const
}

export function getV3DisruptionsModesQueryOptions(
  options?: Parameters<typeof client.v3.disruptions.modes.get>[0],
) {
  return {
    queryKey: getV3DisruptionsModesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.disruptions.modes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v3.disruptions.modes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DisruptionsModesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.disruptions.modes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3DisruptionsModesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.disruptions.modes.get({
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

export function getV3DisruptionsRouteRouteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.route>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.disruptions.route>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/route/{route_id}', toValue(params), keyArgs] as const
}

export function getV3DisruptionsRouteRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.route>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.disruptions.route>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3DisruptionsRouteRouteIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.disruptions
        .route(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.route>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.route>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DisruptionsRouteRouteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3DisruptionsRouteRouteIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.disruptions
          .route(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DisruptionsRouteRouteIdStopStopIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/disruptions/route/{route_id}/stop/{stop_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3DisruptionsRouteRouteIdStopStopIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3DisruptionsRouteRouteIdStopStopIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.disruptions
        .route(toValue(params))
        .stop(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.disruptions.route>['stop']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.disruptions.route>['stop']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DisruptionsRouteRouteIdStopStopIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3DisruptionsRouteRouteIdStopStopIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.disruptions
          .route(toValue(params))
          .stop(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DisruptionsStopStopIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.stop>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.disruptions.stop>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/stop/{stop_id}', toValue(params), keyArgs] as const
}

export function getV3DisruptionsStopStopIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.stop>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.disruptions.stop>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3DisruptionsStopStopIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.disruptions
        .stop(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions.stop>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.disruptions.stop>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DisruptionsStopStopIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3DisruptionsStopStopIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.disruptions
          .stop(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3DisruptionsDisruptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.disruptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/disruptions/{disruption_id}', toValue(params), keyArgs] as const
}

export function getV3DisruptionsDisruptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.disruptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3DisruptionsDisruptionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .disruptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.disruptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.disruptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3DisruptionsDisruptionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV3DisruptionsDisruptionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .disruptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.fare_estimate.min_zone>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/fare_estimate/min_zone/{minZone}/max_zone/{maxZone}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.fare_estimate.min_zone>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.fare_estimate
        .min_zone(toValue(params))
        .max_zone(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.fare_estimate.min_zone>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.fare_estimate.min_zone>['max_zone']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.fare_estimate
          .min_zone(toValue(params))
          .max_zone(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3OutletsQueryKey(options?: Parameters<typeof client.v3.outlets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/outlets', keyArgs] as const
}

export function getV3OutletsQueryOptions(options?: Parameters<typeof client.v3.outlets.get>[0]) {
  return {
    queryKey: getV3OutletsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.outlets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Outlets<
  TData = Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.outlets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.outlets.get>>, { error: null }>['data'],
          ReturnType<typeof getV3OutletsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.outlets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3OutletsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.outlets.get({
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

export function getV3PatternRunRunRefRouteTypeRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.pattern.run>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/pattern/run/{run_ref}/route_type/{route_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3PatternRunRunRefRouteTypeRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.pattern.run>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV3PatternRunRunRefRouteTypeRouteTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.pattern
        .run(toValue(params))
        .route_type(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.pattern.run>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.pattern.run>['route_type']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.pattern.run>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3PatternRunRunRefRouteTypeRouteTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3PatternRunRunRefRouteTypeRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.pattern
          .run(toValue(params))
          .route_type(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3RouteTypesQueryKey(options?: Parameters<typeof client.v3.route_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/route_types', keyArgs] as const
}

export function getV3RouteTypesQueryOptions(
  options?: Parameters<typeof client.v3.route_types.get>[0],
) {
  return {
    queryKey: getV3RouteTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.route_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3RouteTypes<
  TData = Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.route_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.route_types.get>>, { error: null }>['data'],
          ReturnType<typeof getV3RouteTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.route_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3RouteTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.route_types.get({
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

export function getV3RoutesQueryKey(options?: Parameters<typeof client.v3.routes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/routes', keyArgs] as const
}

export function getV3RoutesQueryOptions(options?: Parameters<typeof client.v3.routes.get>[0]) {
  return {
    queryKey: getV3RoutesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.routes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Routes<
  TData = Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.routes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.routes.get>>, { error: null }>['data'],
          ReturnType<typeof getV3RoutesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3RoutesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.routes.get({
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

export function getV3RoutesRouteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.routes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/routes/{route_id}', toValue(params), keyArgs] as const
}

export function getV3RoutesRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.routes>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3RoutesRouteIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .routes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3RoutesRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.routes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.routes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3RoutesRouteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3RoutesRouteIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .routes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3RunsRouteRouteIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs.route>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/runs/route/{route_id}', toValue(params), keyArgs] as const
}

export function getV3RunsRouteRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs.route>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3RunsRouteRouteIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.runs
        .route(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs.route>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.runs.route>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3RunsRouteRouteIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.runs.route>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3RunsRouteRouteIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.runs
          .route(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/runs/route/{route_id}/route_type/{route_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3RunsRouteRouteIdRouteTypeRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.runs
        .route(toValue(params))
        .route_type(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.runs.route>['route_type']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.runs.route>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3RunsRouteRouteIdRouteTypeRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.runs
          .route(toValue(params))
          .route_type(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3RunsRunRefQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs>[0]>,
  options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/runs/{run_ref}', toValue(params), keyArgs] as const
}

export function getV3RunsRunRefQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs>[0]>,
  options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3RunsRunRefQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .runs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3RunsRunRef<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.runs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3RunsRunRefQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v3.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3RunsRunRefQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .runs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3RunsRunRefRouteTypeRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/runs/{run_ref}/route_type/{route_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3RunsRunRefRouteTypeRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3RunsRunRefRouteTypeRouteTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .runs(toValue(params))
        .route_type(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.runs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.runs>['route_type']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.runs>['route_type']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3RunsRunRefRouteTypeRouteTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3RunsRunRefRouteTypeRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .runs(toValue(params))
          .route_type(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3SearchSearchTermQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.search>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/search/{search_term}', toValue(params), keyArgs] as const
}

export function getV3SearchSearchTermQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.search>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3SearchSearchTermQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .search(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3SearchSearchTerm<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.search>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.search>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SearchSearchTermQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.search>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3SearchSearchTermQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stops.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/stops/route/{route_id}/route_type/{route_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3StopsRouteRouteIdRouteTypeRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stops.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.stops
        .route(toValue(params))
        .route_type(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stops.route>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.stops.route>['route_type']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.stops.route>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3StopsRouteRouteIdRouteTypeRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.stops
          .route(toValue(params))
          .route_type(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3StopsStopIdRouteTypeRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stops>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/stops/{stop_id}/route_type/{route_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV3StopsStopIdRouteTypeRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stops>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3StopsStopIdRouteTypeRouteTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .stops(toValue(params))
        .route_type(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v3.stops>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v3.stops>['route_type']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v3.stops>['route_type']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3StopsStopIdRouteTypeRouteTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV3StopsStopIdRouteTypeRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .stops(toValue(params))
          .route_type(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
