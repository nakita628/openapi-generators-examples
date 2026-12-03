import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getChargersQueryOptions(options?: Parameters<typeof client.chargers.get>[0]) {
  return {
    queryKey: getChargersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chargers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChargers<
  TData = Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chargers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chargers.get>>, { error: null }>['data'],
          ReturnType<typeof getChargersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chargers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChargersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chargers.get({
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

export function getChargersChargerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chargers>[0]>,
) {
  return ['chargers', '/chargers/{chargerId}', toValue(params)] as const
}

export function getChargersChargerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chargers>[0]>,
  options?: Parameters<ReturnType<typeof client.chargers>['get']>[0],
) {
  return {
    queryKey: computed(() => getChargersChargerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .chargers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChargersChargerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chargers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chargers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChargersChargerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chargers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChargersChargerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .chargers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.chargers>[0]>) {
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
      const { data, error } = await client.chargers(toValue(params)).charging.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.chargers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getChargingLocationsQueryOptions(
  options?: Parameters<(typeof client)['charging-locations']['get']>[0],
) {
  return {
    queryKey: getChargingLocationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['charging-locations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['charging-locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChargingLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['charging-locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChargingLocationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['charging-locations'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>,
) {
  return [
    'charging-locations',
    '/charging-locations/{chargingLocationId}',
    toValue(params),
  ] as const
}

export function getChargingLocationsChargingLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['charging-locations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChargingLocationsChargingLocationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['charging-locations'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChargingLocationsChargingLocationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getChargingLocationsChargingLocationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['charging-locations'](toValue(params)).get({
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

export function getPutChargingLocationsChargingLocationIdMutationKey() {
  return ['charging-locations', '/charging-locations/{chargingLocationId}', 'PUT'] as const
}

export function getPutChargingLocationsChargingLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['charging-locations']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>) {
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
      const { data, error } = await client['charging-locations'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>) {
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
      const { data, error } = await client['charging-locations'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['charging-locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getHealthReadyQueryOptions(
  options?: Parameters<typeof client.health.ready.get>[0],
) {
  return {
    queryKey: getHealthReadyQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthReady<
  TData = Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.ready.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthReadyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthReadyQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.ready.get({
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

export function getHealthVendorsQueryKey() {
  return ['health', '/health/vendors'] as const
}

export function getHealthVendorsQueryOptions(
  options?: Parameters<typeof client.health.vendors.get>[0],
) {
  return {
    queryKey: getHealthVendorsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.vendors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealthVendors<
  TData = Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.vendors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.vendors.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthVendorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthVendorsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.vendors.get({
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

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getDeleteMeVendorsVendorMutationKey() {
  return ['me', '/me/vendors/{vendor}', 'DELETE'] as const
}

export function getDeleteMeVendorsVendorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.vendors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.me.vendors>[0]>) {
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
      const { data, error } = await client.me.vendors(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.vendors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getStatisticsChargingQueryOptions(
  options: Parameters<typeof client.statistics.charging.get>[0],
) {
  return {
    queryKey: getStatisticsChargingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.statistics.charging.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.statistics.charging.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.statistics.charging.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatisticsChargingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.statistics.charging.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatisticsChargingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.statistics.charging.get({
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

export function getDeleteUsersUserIdMutationKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function getDeleteUsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client
        .users(toValue(params))
        .authorization.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>) {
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
      const { data, error } = await client.users(toValue(params)).link.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getVehiclesQueryOptions(options?: Parameters<typeof client.vehicles.get>[0]) {
  return {
    queryKey: getVehiclesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.vehicles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVehicles<
  TData = Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vehicles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.vehicles.get>>, { error: null }>['data'],
          ReturnType<typeof getVehiclesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vehicles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVehiclesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.vehicles.get({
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

export function getVehiclesVehicleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vehicles', '/vehicles/{vehicleId}', toValue(params), keyArgs] as const
}

export function getVehiclesVehicleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0],
) {
  return {
    queryKey: computed(() => getVehiclesVehicleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vehicles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVehiclesVehicleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehiclesVehicleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vehicles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVehiclesVehicleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vehicles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdChargeStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
) {
  return ['vehicles', '/vehicles/{vehicleId}/charge-state', toValue(params)] as const
}

export function getVehiclesVehicleIdChargeStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['charge-state']['get']>[0],
) {
  return {
    queryKey: computed(() => getVehiclesVehicleIdChargeStateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vehicles(toValue(params))
        ['charge-state'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['charge-state']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehiclesVehicleIdChargeStateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVehiclesVehicleIdChargeStateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vehicles(toValue(params))
          ['charge-state'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>) {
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
      const { data, error } = await client.vehicles(toValue(params)).charging.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
) {
  return ['vehicles', '/vehicles/{vehicleId}/information', toValue(params)] as const
}

export function getVehiclesVehicleIdInformationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['information']['get']>[0],
) {
  return {
    queryKey: computed(() => getVehiclesVehicleIdInformationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vehicles(toValue(params))
        .information.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['information']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehiclesVehicleIdInformationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVehiclesVehicleIdInformationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vehicles(toValue(params))
          .information.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdLocationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
) {
  return ['vehicles', '/vehicles/{vehicleId}/location', toValue(params)] as const
}

export function getVehiclesVehicleIdLocationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['location']['get']>[0],
) {
  return {
    queryKey: computed(() => getVehiclesVehicleIdLocationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vehicles(toValue(params))
        .location.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['location']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehiclesVehicleIdLocationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVehiclesVehicleIdLocationQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vehicles(toValue(params))
          .location.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdOdometerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
) {
  return ['vehicles', '/vehicles/{vehicleId}/odometer', toValue(params)] as const
}

export function getVehiclesVehicleIdOdometerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['odometer']['get']>[0],
) {
  return {
    queryKey: computed(() => getVehiclesVehicleIdOdometerQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vehicles(toValue(params))
        .odometer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['odometer']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehiclesVehicleIdOdometerQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVehiclesVehicleIdOdometerQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vehicles(toValue(params))
          .odometer.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVehiclesVehicleIdSmartChargingPolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
) {
  return ['vehicles', '/vehicles/{vehicleId}/smart-charging-policy', toValue(params)] as const
}

export function getVehiclesVehicleIdSmartChargingPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: Parameters<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>[0],
) {
  return {
    queryKey: computed(() => getVehiclesVehicleIdSmartChargingPolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .vehicles(toValue(params))
        ['smart-charging-policy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.vehicles>['smart-charging-policy']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVehiclesVehicleIdSmartChargingPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getVehiclesVehicleIdSmartChargingPolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .vehicles(toValue(params))
          ['smart-charging-policy'].get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>) {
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
        .vehicles(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>) {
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
      const { data, error } = await client.vehicles(toValue(params)).watch.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.vehicles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.webhooks.firehose.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.firehose.put>[0]
            options?: Parameters<typeof client.webhooks.firehose.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
