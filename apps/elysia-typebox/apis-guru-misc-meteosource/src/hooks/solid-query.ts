import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAirQualityKey() {
  return ['air_quality'] as const
}

export function getFindPlacesKey() {
  return ['find_places'] as const
}

export function getFindPlacesPrefixKey() {
  return ['find_places_prefix'] as const
}

export function getMapKey() {
  return ['map'] as const
}

export function getNearestPlaceKey() {
  return ['nearest_place'] as const
}

export function getPointKey() {
  return ['point'] as const
}

export function getTimeMachineKey() {
  return ['time_machine'] as const
}

export function getAirQualityQueryKey(options?: Parameters<typeof client.air_quality.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['air_quality', '/air_quality', keyArgs] as const
}

export function getAirQualityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.air_quality.get>>['error'], null>,
>(options?: Parameters<typeof client.air_quality.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAirQualityQueryKey>
  >({
    queryKey: getAirQualityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.air_quality.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAirQuality<
  TData = Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.air_quality.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAirQualityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.air_quality.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAirQualityQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFindPlacesQueryKey(options: Parameters<typeof client.find_places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['find_places', '/find_places', keyArgs] as const
}

export function getFindPlacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_places.get>>['error'], null>,
>(options: Parameters<typeof client.find_places.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindPlacesQueryKey>
  >({
    queryKey: getFindPlacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.find_places.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindPlaces<
  TData = Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_places.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFindPlacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_places.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindPlacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getFindPlacesPrefixQueryKey(
  options: Parameters<typeof client.find_places_prefix.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['find_places_prefix', '/find_places_prefix', keyArgs] as const
}

export function getFindPlacesPrefixQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_places_prefix.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_places_prefix.get>>['error'], null>,
>(options: Parameters<typeof client.find_places_prefix.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.find_places_prefix.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindPlacesPrefixQueryKey>
  >({
    queryKey: getFindPlacesPrefixQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.find_places_prefix.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createFindPlacesPrefix<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_places_prefix.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_places_prefix.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.find_places_prefix.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFindPlacesPrefixQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_places_prefix.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFindPlacesPrefixQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMapQueryKey(options: Parameters<typeof client.map.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map', keyArgs] as const
}

export function getMapQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.map.get>>['error'], null>,
>(options: Parameters<typeof client.map.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMapQueryKey>
  >({
    queryKey: getMapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.map.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMap<
  TData = Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.map.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.map.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMapQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNearestPlaceQueryKey(options: Parameters<typeof client.nearest_place.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nearest_place', '/nearest_place', keyArgs] as const
}

export function getNearestPlaceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nearest_place.get>>['error'], null>,
>(options: Parameters<typeof client.nearest_place.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNearestPlaceQueryKey>
  >({
    queryKey: getNearestPlaceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nearest_place.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNearestPlace<
  TData = Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nearest_place.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNearestPlaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nearest_place.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNearestPlaceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPointQueryKey(options?: Parameters<typeof client.point.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['point', '/point', keyArgs] as const
}

export function getPointQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.point.get>>['error'], null>,
>(options?: Parameters<typeof client.point.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPointQueryKey>
  >({
    queryKey: getPointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.point.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPoint<
  TData = Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.point.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPointQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.point.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPointQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTimeMachineQueryKey(options: Parameters<typeof client.time_machine.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_machine', '/time_machine', keyArgs] as const
}

export function getTimeMachineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_machine.get>>['error'], null>,
>(options: Parameters<typeof client.time_machine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimeMachineQueryKey>
  >({
    queryKey: getTimeMachineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.time_machine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimeMachine<
  TData = Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_machine.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimeMachineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_machine.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTimeMachineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
