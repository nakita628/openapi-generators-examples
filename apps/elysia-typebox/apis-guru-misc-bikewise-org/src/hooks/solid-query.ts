import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2IncidentsQueryKey(options?: Parameters<typeof client.v2.incidents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/incidents', keyArgs] as const
}

export function getV2IncidentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.incidents.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.incidents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.incidents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2IncidentsQueryKey>
  >({
    queryKey: getV2IncidentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.incidents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Incidents<
  TData = Extract<Awaited<ReturnType<typeof client.v2.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.incidents.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.incidents.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2IncidentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.incidents.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2IncidentsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2IncidentsIdQueryKey(params: Parameters<typeof client.v2.incidents>[0]) {
  return ['v2', '/v2/incidents/{id}', params] as const
}

export function getV2IncidentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.incidents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.incidents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.incidents>[0],
  options?: Parameters<ReturnType<typeof client.v2.incidents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.incidents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2IncidentsIdQueryKey>
  >({
    queryKey: getV2IncidentsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .incidents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2IncidentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.incidents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.incidents>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.incidents>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.incidents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2IncidentsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.incidents>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2IncidentsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV2LocationsQueryKey(options?: Parameters<typeof client.v2.locations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations', keyArgs] as const
}

export function getV2LocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsQueryKey>
  >({
    queryKey: getV2LocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2LocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2LocationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV2LocationsMarkersQueryKey(
  options?: Parameters<typeof client.v2.locations.markers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/markers', keyArgs] as const
}

export function getV2LocationsMarkersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.locations.markers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.markers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.locations.markers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.locations.markers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsMarkersQueryKey>
  >({
    queryKey: getV2LocationsMarkersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.markers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2LocationsMarkers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.locations.markers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.markers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.locations.markers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2LocationsMarkersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.markers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2LocationsMarkersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
