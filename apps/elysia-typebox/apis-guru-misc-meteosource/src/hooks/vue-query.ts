import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getAirQualityQueryOptions(options?: Parameters<typeof client.air_quality.get>[0]) {
  return {
    queryKey: getAirQualityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.air_quality.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAirQuality<
  TData = Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.air_quality.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.air_quality.get>>, { error: null }>['data'],
          ReturnType<typeof getAirQualityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.air_quality.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAirQualityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.air_quality.get({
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

export function getFindPlacesQueryKey(options: Parameters<typeof client.find_places.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['find_places', '/find_places', keyArgs] as const
}

export function getFindPlacesQueryOptions(options: Parameters<typeof client.find_places.get>[0]) {
  return {
    queryKey: getFindPlacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.find_places.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindPlaces<
  TData = Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_places.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.find_places.get>>, { error: null }>['data'],
          ReturnType<typeof getFindPlacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_places.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindPlacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.find_places.get({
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

export function getFindPlacesPrefixQueryKey(
  options: Parameters<typeof client.find_places_prefix.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['find_places_prefix', '/find_places_prefix', keyArgs] as const
}

export function getFindPlacesPrefixQueryOptions(
  options: Parameters<typeof client.find_places_prefix.get>[0],
) {
  return {
    queryKey: getFindPlacesPrefixQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.find_places_prefix.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFindPlacesPrefix<
  TData = Extract<
    Awaited<ReturnType<typeof client.find_places_prefix.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.find_places_prefix.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.find_places_prefix.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.find_places_prefix.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFindPlacesPrefixQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.find_places_prefix.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFindPlacesPrefixQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.find_places_prefix.get({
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

export function getMapQueryKey(options: Parameters<typeof client.map.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['map', '/map', keyArgs] as const
}

export function getMapQueryOptions(options: Parameters<typeof client.map.get>[0]) {
  return {
    queryKey: getMapQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.map.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMap<
  TData = Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.map.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.map.get>>, { error: null }>['data'],
          ReturnType<typeof getMapQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.map.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMapQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.map.get({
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

export function getNearestPlaceQueryKey(options: Parameters<typeof client.nearest_place.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nearest_place', '/nearest_place', keyArgs] as const
}

export function getNearestPlaceQueryOptions(
  options: Parameters<typeof client.nearest_place.get>[0],
) {
  return {
    queryKey: getNearestPlaceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nearest_place.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNearestPlace<
  TData = Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nearest_place.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nearest_place.get>>, { error: null }>['data'],
          ReturnType<typeof getNearestPlaceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nearest_place.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNearestPlaceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nearest_place.get({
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

export function getPointQueryKey(options?: Parameters<typeof client.point.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['point', '/point', keyArgs] as const
}

export function getPointQueryOptions(options?: Parameters<typeof client.point.get>[0]) {
  return {
    queryKey: getPointQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.point.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePoint<
  TData = Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.point.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.point.get>>, { error: null }>['data'],
          ReturnType<typeof getPointQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.point.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPointQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.point.get({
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

export function getTimeMachineQueryKey(options: Parameters<typeof client.time_machine.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['time_machine', '/time_machine', keyArgs] as const
}

export function getTimeMachineQueryOptions(options: Parameters<typeof client.time_machine.get>[0]) {
  return {
    queryKey: getTimeMachineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.time_machine.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimeMachine<
  TData = Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.time_machine.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.time_machine.get>>, { error: null }>['data'],
          ReturnType<typeof getTimeMachineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.time_machine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimeMachineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.time_machine.get({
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
