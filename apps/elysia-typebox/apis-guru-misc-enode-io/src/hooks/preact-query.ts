import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getChargersKey() {
  return ['chargers'] as const
}

export function getChargingLocationsKey() {
  return ['charging-locations'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVehiclesKey() {
  return ['vehicles'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getChargersQueryKey(options?: Parameters<typeof client.chargers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chargers', '/chargers', keyArgs] as const
}

export function getChargersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chargers.get>>['error'], null>,
>(options?: Parameters<typeof client.chargers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChargersQueryKey>
  >({
    queryKey: getChargersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chargers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChargers<
  TData = Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chargers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChargersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chargers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChargersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChargers<
  TData = Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chargers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getChargersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chargers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChargersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getChargersChargerIdQueryKey(params: Parameters<typeof client.chargers>[0]) {
  return ['chargers', '/chargers/{chargerId}', params] as const
}

export function getChargersChargerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chargers>[0],
  options?: Parameters<ReturnType<typeof client.chargers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChargersChargerIdQueryKey>
  >({
    queryKey: getChargersChargerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .chargers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChargersChargerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chargers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargersChargerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chargers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChargersChargerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChargersChargerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.chargers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargersChargerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chargers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChargersChargerIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChargersChargerIdChargingMutationKey() {
  return ['chargers', '/chargers/{chargerId}/charging', 'POST'] as const
}

export function getPostChargersChargerIdChargingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chargers>['charging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.chargers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chargers>['charging']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.chargers>['charging']['post']>[0]
      options?: Parameters<ReturnType<typeof client.chargers>['charging']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChargersChargerIdChargingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chargers(params).charging.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChargersChargerIdCharging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chargers>['charging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.chargers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.chargers>['charging']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.chargers>['charging']['post']>[0]
          options?: Parameters<ReturnType<typeof client.chargers>['charging']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChargersChargerIdChargingMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChargingLocationsQueryKey() {
  return ['charging-locations', '/charging-locations'] as const
}

export function getChargingLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['charging-locations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['charging-locations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChargingLocationsQueryKey>
  >({
    queryKey: getChargingLocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['charging-locations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChargingLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['charging-locations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargingLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['charging-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getChargingLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseChargingLocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['charging-locations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargingLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['charging-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getChargingLocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostChargingLocationsMutationKey() {
  return ['charging-locations', '/charging-locations', 'POST'] as const
}

export function getPostChargingLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['charging-locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['charging-locations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['charging-locations']['post']>[0]
      options?: Parameters<(typeof client)['charging-locations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChargingLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['charging-locations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChargingLocations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['charging-locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['charging-locations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['charging-locations']['post']>[0]
          options?: Parameters<(typeof client)['charging-locations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChargingLocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChargingLocationsChargingLocationIdQueryKey(
  params: Parameters<(typeof client)['charging-locations']>[0],
) {
  return ['charging-locations', '/charging-locations/{chargingLocationId}', params] as const
}

export function getChargingLocationsChargingLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['charging-locations']>[0],
  options?: Parameters<ReturnType<(typeof client)['charging-locations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChargingLocationsChargingLocationIdQueryKey>
  >({
    queryKey: getChargingLocationsChargingLocationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['charging-locations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useChargingLocationsChargingLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['charging-locations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargingLocationsChargingLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['charging-locations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChargingLocationsChargingLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChargingLocationsChargingLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['charging-locations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargingLocationsChargingLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['charging-locations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChargingLocationsChargingLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutChargingLocationsChargingLocationIdMutationKey() {
  return ['charging-locations', '/charging-locations/{chargingLocationId}', 'PUT'] as const
}

export function getPutChargingLocationsChargingLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['charging-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['charging-locations']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['charging-locations']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChargingLocationsChargingLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['charging-locations'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChargingLocationsChargingLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['charging-locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['charging-locations']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['charging-locations']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutChargingLocationsChargingLocationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChargingLocationsChargingLocationIdMutationKey() {
  return ['charging-locations', '/charging-locations/{chargingLocationId}', 'DELETE'] as const
}

export function getDeleteChargingLocationsChargingLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['charging-locations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['charging-locations']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['charging-locations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChargingLocationsChargingLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['charging-locations'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChargingLocationsChargingLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['charging-locations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['charging-locations']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['charging-locations']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChargingLocationsChargingLocationIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthReadyQueryKey() {
  return ['health', '/health/ready'] as const
}

export function getHealthReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.health.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthReadyQueryKey>
  >({
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHealthVendorsQueryKey() {
  return ['health', '/health/vendors'] as const
}

export function getHealthVendorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.vendors.get>>['error'], null>,
>(options?: Parameters<typeof client.health.vendors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthVendorsQueryKey>
  >({
    queryKey: getHealthVendorsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.vendors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealthVendors<
  TData = Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.vendors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthVendorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthVendorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthVendors<
  TData = Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.vendors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthVendorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthVendorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMeVendorsVendorMutationKey() {
  return ['me', '/me/vendors/{vendor}', 'DELETE'] as const
}

export function getDeleteMeVendorsVendorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.vendors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.vendors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.vendors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.vendors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.vendors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeVendorsVendorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.vendors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeVendorsVendor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.vendors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.vendors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.vendors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.me.vendors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.me.vendors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMeVendorsVendorMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatisticsChargingQueryKey(
  options: Parameters<typeof client.statistics.charging.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['statistics', '/statistics/charging', keyArgs] as const
}

export function getStatisticsChargingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.charging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.charging.get>>['error'], null>,
>(options: Parameters<typeof client.statistics.charging.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.statistics.charging.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatisticsChargingQueryKey>
  >({
    queryKey: getStatisticsChargingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.statistics.charging.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatisticsCharging<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.charging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.charging.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.charging.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsChargingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.charging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getStatisticsChargingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatisticsCharging<
  TData = Extract<
    Awaited<ReturnType<typeof client.statistics.charging.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.statistics.charging.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.statistics.charging.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatisticsChargingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.charging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getStatisticsChargingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUsersUserIdAuthorizationMutationKey() {
  return ['users', '/users/{userId}/authorization', 'DELETE'] as const
}

export function getDeleteUsersUserIdAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['authorization']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['authorization']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.users>['authorization']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.users>['authorization']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsersUserIdAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).authorization.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserIdAuthorization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['authorization']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['authorization']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.users>['authorization']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.users>['authorization']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsersUserIdAuthorizationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersUserIdLinkMutationKey() {
  return ['users', '/users/{userId}/link', 'POST'] as const
}

export function getPostUsersUserIdLinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['link']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.users>['link']['post']>[0]
      options?: Parameters<ReturnType<typeof client.users>['link']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersUserIdLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users(params).link.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersUserIdLink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['link']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['link']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.users>['link']['post']>[0]
          options?: Parameters<ReturnType<typeof client.users>['link']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersUserIdLinkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVehiclesQueryKey(options?: Parameters<typeof client.vehicles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicles', '/vehicles', keyArgs] as const
}

export function getVehiclesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicles.get>>['error'], null>,
>(options?: Parameters<typeof client.vehicles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesQueryKey>
  >({
    queryKey: getVehiclesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vehicles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVehicles<
  TData = Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vehicles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVehiclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVehicles<
  TData = Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vehicles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVehiclesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVehiclesVehicleIdQueryKey(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicles', '/vehicles/{vehicleId}', params, keyArgs] as const
}

export function getVehiclesVehicleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesVehicleIdQueryKey>
  >({
    queryKey: getVehiclesVehicleIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vehicles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVehiclesVehicleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVehiclesVehicleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVehiclesVehicleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVehiclesVehicleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVehiclesVehicleIdChargeStateQueryKey(
  params: Parameters<typeof client.vehicles>[0],
) {
  return ['vehicles', '/vehicles/{vehicleId}/charge-state', params] as const
}

export function getVehiclesVehicleIdChargeStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['charge-state']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesVehicleIdChargeStateQueryKey>
  >({
    queryKey: getVehiclesVehicleIdChargeStateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vehicles(params)
        ['charge-state'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVehiclesVehicleIdChargeState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdChargeStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['charge-state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVehiclesVehicleIdChargeStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVehiclesVehicleIdChargeState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdChargeStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['charge-state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVehiclesVehicleIdChargeStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostVehiclesVehicleIdChargingMutationKey() {
  return ['vehicles', '/vehicles/{vehicleId}/charging', 'POST'] as const
}

export function getPostVehiclesVehicleIdChargingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vehicles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['charging']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vehicles>['charging']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vehicles>['charging']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVehiclesVehicleIdChargingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vehicles(params).charging.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVehiclesVehicleIdCharging<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['charging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['charging']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.vehicles>['charging']['post']>[0]
          options?: Parameters<ReturnType<typeof client.vehicles>['charging']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVehiclesVehicleIdChargingMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdInformationQueryKey(
  params: Parameters<typeof client.vehicles>[0],
) {
  return ['vehicles', '/vehicles/{vehicleId}/information', params] as const
}

export function getVehiclesVehicleIdInformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['information']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesVehicleIdInformationQueryKey>
  >({
    queryKey: getVehiclesVehicleIdInformationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vehicles(params)
        .information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVehiclesVehicleIdInformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['information']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVehiclesVehicleIdInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVehiclesVehicleIdInformation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['information']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVehiclesVehicleIdInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdLocationQueryKey(
  params: Parameters<typeof client.vehicles>[0],
) {
  return ['vehicles', '/vehicles/{vehicleId}/location', params] as const
}

export function getVehiclesVehicleIdLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['location']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesVehicleIdLocationQueryKey>
  >({
    queryKey: getVehiclesVehicleIdLocationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vehicles(params)
        .location.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVehiclesVehicleIdLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['location']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVehiclesVehicleIdLocationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVehiclesVehicleIdLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['location']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVehiclesVehicleIdLocationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdOdometerQueryKey(
  params: Parameters<typeof client.vehicles>[0],
) {
  return ['vehicles', '/vehicles/{vehicleId}/odometer', params] as const
}

export function getVehiclesVehicleIdOdometerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['odometer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesVehicleIdOdometerQueryKey>
  >({
    queryKey: getVehiclesVehicleIdOdometerQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vehicles(params)
        .odometer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVehiclesVehicleIdOdometer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdOdometerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['odometer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVehiclesVehicleIdOdometerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVehiclesVehicleIdOdometer<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdOdometerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['odometer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVehiclesVehicleIdOdometerQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdSmartChargingPolicyQueryKey(
  params: Parameters<typeof client.vehicles>[0],
) {
  return ['vehicles', '/vehicles/{vehicleId}/smart-charging-policy', params] as const
}

export function getVehiclesVehicleIdSmartChargingPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVehiclesVehicleIdSmartChargingPolicyQueryKey>
  >({
    queryKey: getVehiclesVehicleIdSmartChargingPolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vehicles(params)
        ['smart-charging-policy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVehiclesVehicleIdSmartChargingPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdSmartChargingPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVehiclesVehicleIdSmartChargingPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVehiclesVehicleIdSmartChargingPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVehiclesVehicleIdSmartChargingPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVehiclesVehicleIdSmartChargingPolicyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVehiclesVehicleIdSmartChargingPolicyMutationKey() {
  return ['vehicles', '/vehicles/{vehicleId}/smart-charging-policy', 'PUT'] as const
}

export function getPutVehiclesVehicleIdSmartChargingPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vehicles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>[0]
      options?: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVehiclesVehicleIdSmartChargingPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .vehicles(params)
        ['smart-charging-policy'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVehiclesVehicleIdSmartChargingPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.vehicles>['smart-charging-policy']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVehiclesVehicleIdSmartChargingPolicyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVehiclesVehicleIdWatchMutationKey() {
  return ['vehicles', '/vehicles/{vehicleId}/watch', 'POST'] as const
}

export function getPostVehiclesVehicleIdWatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vehicles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vehicles>['watch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vehicles>['watch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vehicles>['watch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVehiclesVehicleIdWatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vehicles(params).watch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVehiclesVehicleIdWatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['watch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vehicles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vehicles>['watch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vehicles>['watch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.vehicles>['watch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVehiclesVehicleIdWatchMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutWebhooksFirehoseMutationKey() {
  return ['webhooks', '/webhooks/firehose', 'PUT'] as const
}

export function getPutWebhooksFirehoseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.firehose.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.firehose.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.firehose.put>[0]
      options?: Parameters<typeof client.webhooks.firehose.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhooksFirehoseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.firehose.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhooksFirehose<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.firehose.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhooks.firehose.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhooks.firehose.put>[0]
          options?: Parameters<typeof client.webhooks.firehose.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWebhooksFirehoseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWebhooksFirehoseTestMutationKey() {
  return ['webhooks', '/webhooks/firehose/test', 'POST'] as const
}

export function getPostWebhooksFirehoseTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.firehose.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.webhooks.firehose.test.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.webhooks.firehose.test.post>[0]
      options?: Parameters<typeof client.webhooks.firehose.test.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksFirehoseTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.firehose.test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhooksFirehoseTest<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.firehose.test.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.webhooks.firehose.test.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.webhooks.firehose.test.post>[0]
          options?: Parameters<typeof client.webhooks.firehose.test.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWebhooksFirehoseTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
