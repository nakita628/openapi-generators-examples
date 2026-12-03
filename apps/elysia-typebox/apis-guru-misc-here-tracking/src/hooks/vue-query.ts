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

export function getAliasesKey() {
  return ['aliases'] as const
}

export function getAssociationsKey() {
  return ['associations'] as const
}

export function getBulkjobsKey() {
  return ['bulkjobs'] as const
}

export function getC2cKey() {
  return ['c2c'] as const
}

export function getDeviceAssociationsKey() {
  return ['device-associations'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getGeofenceAssociationsKey() {
  return ['geofence-associations'] as const
}

export function getGeofencesKey() {
  return ['geofences'] as const
}

export function getLabelsKey() {
  return ['labels'] as const
}

export function getLargedataKey() {
  return ['largedata'] as const
}

export function getLocationsKey() {
  return ['locations'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getRegistryKey() {
  return ['registry'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getSensorsKey() {
  return ['sensors'] as const
}

export function getShadowsKey() {
  return ['shadows'] as const
}

export function getShipmentReportsKey() {
  return ['shipment-reports'] as const
}

export function getShipmentsKey() {
  return ['shipments'] as const
}

export function getTracesKey() {
  return ['traces'] as const
}

export function getTransitionsKey() {
  return ['transitions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getAliasesV2QueryKey(options?: Parameters<typeof client.aliases.v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases/v2', keyArgs] as const
}

export function getAliasesV2QueryOptions(options?: Parameters<typeof client.aliases.v2.get>[0]) {
  return {
    queryKey: getAliasesV2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesV2<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
          ReturnType<typeof getAliasesV2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAliasesV2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases.v2.get({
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

export function getAliasesV2HealthQueryKey() {
  return ['aliases', '/aliases/v2/health'] as const
}

export function getAliasesV2HealthQueryOptions(
  options?: Parameters<typeof client.aliases.v2.health.get>[0],
) {
  return {
    queryKey: getAliasesV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesV2Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.aliases.v2.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.aliases.v2.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.aliases.v2.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAliasesV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAliasesV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases.v2.health.get({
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

export function getAliasesV2TrackingIdQueryKey() {
  return ['aliases', '/aliases/v2/trackingId'] as const
}

export function getAliasesV2TrackingIdQueryOptions(
  options?: Parameters<typeof client.aliases.v2.trackingId.get>[0],
) {
  return {
    queryKey: getAliasesV2TrackingIdQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases.v2.trackingId.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesV2TrackingId<
  TData = Extract<
    Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAliasesV2TrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.v2.trackingId.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAliasesV2TrackingIdQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases.v2.trackingId.get({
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

export function getAliasesV2VersionQueryKey() {
  return ['aliases', '/aliases/v2/version'] as const
}

export function getAliasesV2VersionQueryOptions(
  options?: Parameters<typeof client.aliases.v2.version.get>[0],
) {
  return {
    queryKey: getAliasesV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.aliases.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.aliases.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.aliases.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAliasesV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAliasesV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases.v2.version.get({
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

export function getAliasesV2TrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.aliases.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases/v2/{trackingId}', toValue(params), keyArgs] as const
}

export function getAliasesV2TrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.aliases.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getAliasesV2TrackingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesV2TrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAliasesV2TrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.aliases.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAliasesV2TrackingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAliasesV2TrackingIdMutationKey() {
  return ['aliases', '/aliases/v2/{trackingId}', 'DELETE'] as const
}

export function getDeleteAliasesV2TrackingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[0]
      options: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAliasesV2TrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[0]
            options: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[1]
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
  const mutationDefaults = getDeleteAliasesV2TrackingIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutAliasesV2TrackingIdBatchMutationKey() {
  return ['aliases', '/aliases/v2/{trackingId}/batch', 'PUT'] as const
}

export function getPutAliasesV2TrackingIdBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[0]
      options?: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAliasesV2TrackingIdBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases.v2(toValue(params)).batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliasesV2TrackingIdBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[1]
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
  const mutationDefaults = getPutAliasesV2TrackingIdBatchMutationOptions<TError, TOnMutateResult>(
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

export function getAliasesV2TrackingIdTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'aliases',
    '/aliases/v2/{trackingId}/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAliasesV2TrackingIdTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>[0],
) {
  return {
    queryKey: computed(() => getAliasesV2TrackingIdTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.aliases
        .v2(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAliasesV2TrackingIdType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAliasesV2TrackingIdTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAliasesV2TrackingIdTypeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.aliases
          .v2(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteAliasesV2TrackingIdTypeMutationKey() {
  return ['aliases', '/aliases/v2/{trackingId}/{type}', 'DELETE'] as const
}

export function getDeleteAliasesV2TrackingIdTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAliasesV2TrackingIdTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases
        .v2(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesV2TrackingIdType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[1]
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
  const mutationDefaults = getDeleteAliasesV2TrackingIdTypeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPutAliasesV2TrackingIdTypeExternalIdMutationKey() {
  return ['aliases', '/aliases/v2/{trackingId}/{type}/{externalId}', 'PUT'] as const
}

export function getPutAliasesV2TrackingIdTypeExternalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAliasesV2TrackingIdTypeExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases
        .v2(toValue(params))(toValue(params2))(toValue(params3))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliasesV2TrackingIdTypeExternalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']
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
  const mutationDefaults = getPutAliasesV2TrackingIdTypeExternalIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAliasesV2TrackingIdTypeExternalIdMutationKey() {
  return ['aliases', '/aliases/v2/{trackingId}/{type}/{externalId}', 'DELETE'] as const
}

export function getDeleteAliasesV2TrackingIdTypeExternalIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAliasesV2TrackingIdTypeExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases
        .v2(toValue(params))(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliasesV2TrackingIdTypeExternalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.aliases.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.aliases.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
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
  const mutationDefaults = getDeleteAliasesV2TrackingIdTypeExternalIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAssociationsV3DevicesBatchUpdateMutationKey() {
  return ['associations', '/associations/v3/devices/batchUpdate', 'PUT'] as const
}

export function getPutAssociationsV3DevicesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[0]
      options?: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssociationsV3DevicesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations.v3.devices.batchUpdate.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssociationsV3DevicesBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[0]
            options?: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[1]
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
  const mutationDefaults = getPutAssociationsV3DevicesBatchUpdateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssociationsV3DevicesTrackingIdBatchCreateMutationKey() {
  return ['associations', '/associations/v3/devices/{trackingId}/batchCreate', 'POST'] as const
}

export function getPostAssociationsV3DevicesTrackingIdBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociationsV3DevicesTrackingIdBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations.v3
        .devices(toValue(params))
        .batchCreate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssociationsV3DevicesTrackingIdBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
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
  const mutationDefaults = getPostAssociationsV3DevicesTrackingIdBatchCreateMutationOptions<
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

export function getPostAssociationsV3DevicesTrackingIdBatchDeleteMutationKey() {
  return ['associations', '/associations/v3/devices/{trackingId}/batchDelete', 'POST'] as const
}

export function getPostAssociationsV3DevicesTrackingIdBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociationsV3DevicesTrackingIdBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations.v3
        .devices(toValue(params))
        .batchDelete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssociationsV3DevicesTrackingIdBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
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
  const mutationDefaults = getPostAssociationsV3DevicesTrackingIdBatchDeleteMutationOptions<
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

export function getAssociationsV3GeofencesGeofenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.geofences>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3.geofences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'associations',
    '/associations/v3/geofences/{geofenceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAssociationsV3GeofencesGeofenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.geofences>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3.geofences>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsV3GeofencesGeofenceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations.v3
        .geofences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3GeofencesGeofenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.geofences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3GeofencesGeofenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations.v3.geofences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationsV3GeofencesGeofenceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations.v3
          .geofences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationsV3HealthQueryKey() {
  return ['associations', '/associations/v3/health'] as const
}

export function getAssociationsV3HealthQueryOptions(
  options?: Parameters<typeof client.associations.v3.health.get>[0],
) {
  return {
    queryKey: getAssociationsV3HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.associations.v3.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.associations.v3.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.associations.v3.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.associations.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssociationsV3HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations.v3.health.get({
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

export function getAssociationsV3RulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/rules/{ruleId}', toValue(params), keyArgs] as const
}

export function getAssociationsV3RulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.rules>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3.rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsV3RulesRuleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations.v3
        .rules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3RulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.rules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3RulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations.v3.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationsV3RulesRuleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations.v3
          .rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationsV3SensorsSensorRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.sensors>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3.sensors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'associations',
    '/associations/v3/sensors/{sensorRuleId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAssociationsV3SensorsSensorRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.sensors>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3.sensors>['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsV3SensorsSensorRuleIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations.v3
        .sensors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3SensorsSensorRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3.sensors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3SensorsSensorRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations.v3.sensors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationsV3SensorsSensorRuleIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations.v3
          .sensors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAssociationsV3VersionQueryKey() {
  return ['associations', '/associations/v3/version'] as const
}

export function getAssociationsV3VersionQueryOptions(
  options?: Parameters<typeof client.associations.v3.version.get>[0],
) {
  return {
    queryKey: getAssociationsV3VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations.v3.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.associations.v3.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.associations.v3.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.associations.v3.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.associations.v3.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.associations.v3.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAssociationsV3VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations.v3.version.get({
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

export function getAssociationsV3TrackingIdGeofencesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3>['geofences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'associations',
    '/associations/v3/{trackingId}/geofences',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAssociationsV3TrackingIdGeofencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3>['geofences']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsV3TrackingIdGeofencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .geofences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3TrackingIdGeofences<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3TrackingIdGeofencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations.v3>['geofences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationsV3TrackingIdGeofencesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations
          .v3(toValue(params))
          .geofences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAssociationsV3TrackingIdGeofencesGeofenceIdMutationKey() {
  return ['associations', '/associations/v3/{trackingId}/geofences/{geofenceId}', 'PUT'] as const
}

export function getPutAssociationsV3TrackingIdGeofencesGeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['geofences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssociationsV3TrackingIdGeofencesGeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .geofences(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssociationsV3TrackingIdGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['geofences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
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
  const mutationDefaults = getPutAssociationsV3TrackingIdGeofencesGeofenceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAssociationsV3TrackingIdGeofencesGeofenceIdMutationKey() {
  return ['associations', '/associations/v3/{trackingId}/geofences/{geofenceId}', 'DELETE'] as const
}

export function getDeleteAssociationsV3TrackingIdGeofencesGeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['geofences']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssociationsV3TrackingIdGeofencesGeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .geofences(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssociationsV3TrackingIdGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['geofences']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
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
  const mutationDefaults = getDeleteAssociationsV3TrackingIdGeofencesGeofenceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssociationsV3TrackingIdRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3>['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/{trackingId}/rules', toValue(params), keyArgs] as const
}

export function getAssociationsV3TrackingIdRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3>['rules']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsV3TrackingIdRulesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .rules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3TrackingIdRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3TrackingIdRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations.v3>['rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationsV3TrackingIdRulesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations
          .v3(toValue(params))
          .rules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAssociationsV3TrackingIdRulesRuleIdMutationKey() {
  return ['associations', '/associations/v3/{trackingId}/rules/{ruleId}', 'PUT'] as const
}

export function getPutAssociationsV3TrackingIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['rules']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssociationsV3TrackingIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .rules(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssociationsV3TrackingIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']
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
  const mutationDefaults = getPutAssociationsV3TrackingIdRulesRuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAssociationsV3TrackingIdRulesRuleIdMutationKey() {
  return ['associations', '/associations/v3/{trackingId}/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteAssociationsV3TrackingIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['rules']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssociationsV3TrackingIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .rules(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssociationsV3TrackingIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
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
  const mutationDefaults = getDeleteAssociationsV3TrackingIdRulesRuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssociationsV3TrackingIdSensorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3>['sensors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'associations',
    '/associations/v3/{trackingId}/sensors',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAssociationsV3TrackingIdSensorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.associations.v3>['sensors']['get']>[0],
) {
  return {
    queryKey: computed(() => getAssociationsV3TrackingIdSensorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .sensors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAssociationsV3TrackingIdSensors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAssociationsV3TrackingIdSensorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.associations.v3>['sensors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAssociationsV3TrackingIdSensorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.associations
          .v3(toValue(params))
          .sensors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAssociationsV3TrackingIdSensorsSensorRuleIdMutationKey() {
  return ['associations', '/associations/v3/{trackingId}/sensors/{sensorRuleId}', 'PUT'] as const
}

export function getPutAssociationsV3TrackingIdSensorsSensorRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['sensors']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAssociationsV3TrackingIdSensorsSensorRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .sensors(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAssociationsV3TrackingIdSensorsSensorRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['sensors']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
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
  const mutationDefaults = getPutAssociationsV3TrackingIdSensorsSensorRuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAssociationsV3TrackingIdSensorsSensorRuleIdMutationKey() {
  return ['associations', '/associations/v3/{trackingId}/sensors/{sensorRuleId}', 'DELETE'] as const
}

export function getDeleteAssociationsV3TrackingIdSensorsSensorRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['sensors']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssociationsV3TrackingIdSensorsSensorRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations
        .v3(toValue(params))
        .sensors(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAssociationsV3TrackingIdSensorsSensorRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.associations.v3>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.associations.v3>['sensors']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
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
  const mutationDefaults = getDeleteAssociationsV3TrackingIdSensorsSensorRuleIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBulkjobsV4DeviceUploadsQueryKey(
  options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads', keyArgs] as const
}

export function getBulkjobsV4DeviceUploadsQueryOptions(
  options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.get>[0],
) {
  return {
    queryKey: getBulkjobsV4DeviceUploadsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulkjobs.v4.deviceUploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkjobsV4DeviceUploads<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkjobsV4DeviceUploadsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkjobsV4DeviceUploadsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulkjobs.v4.deviceUploads.get({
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

export function getPostBulkjobsV4DeviceUploadsMutationKey() {
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads', 'POST'] as const
}

export function getPostBulkjobsV4DeviceUploadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[0]
      options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBulkjobsV4DeviceUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulkjobs.v4.deviceUploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBulkjobsV4DeviceUploads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[0]
            options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[1]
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
  const mutationDefaults = getPostBulkjobsV4DeviceUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchBulkjobsV4DeviceUploadsJobIdMutationKey() {
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads/{jobId}', 'PATCH'] as const
}

export function getPatchBulkjobsV4DeviceUploadsJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchBulkjobsV4DeviceUploadsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bulkjobs.v4
        .deviceUploads(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchBulkjobsV4DeviceUploadsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[1]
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
  const mutationDefaults = getPatchBulkjobsV4DeviceUploadsJobIdMutationOptions<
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

export function getBulkjobsV4DeviceUploadsJobIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
  options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'bulkjobs',
    '/bulkjobs/v4/deviceUploads/{jobId}/results',
    toValue(params),
    keyArgs,
  ] as const
}

export function getBulkjobsV4DeviceUploadsJobIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
  options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getBulkjobsV4DeviceUploadsJobIdResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulkjobs.v4
        .deviceUploads(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBulkjobsV4DeviceUploadsJobIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkjobsV4DeviceUploadsJobIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBulkjobsV4DeviceUploadsJobIdResultsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBulkjobsV4DeviceUploadsJobIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
) {
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads/{jobId}/status', toValue(params)] as const
}

export function getBulkjobsV4DeviceUploadsJobIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
  options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getBulkjobsV4DeviceUploadsJobIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulkjobs.v4
        .deviceUploads(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBulkjobsV4DeviceUploadsJobIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.bulkjobs.v4.deviceUploads>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkjobsV4DeviceUploadsJobIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBulkjobsV4DeviceUploadsJobIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBulkjobsV4HealthQueryKey() {
  return ['bulkjobs', '/bulkjobs/v4/health'] as const
}

export function getBulkjobsV4HealthQueryOptions(
  options?: Parameters<typeof client.bulkjobs.v4.health.get>[0],
) {
  return {
    queryKey: getBulkjobsV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulkjobs.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkjobsV4Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkjobsV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulkjobs.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkjobsV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulkjobs.v4.health.get({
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

export function getBulkjobsV4VersionQueryKey() {
  return ['bulkjobs', '/bulkjobs/v4/version'] as const
}

export function getBulkjobsV4VersionQueryOptions(
  options?: Parameters<typeof client.bulkjobs.v4.version.get>[0],
) {
  return {
    queryKey: getBulkjobsV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.bulkjobs.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBulkjobsV4Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBulkjobsV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bulkjobs.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBulkjobsV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.bulkjobs.v4.version.get({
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

export function getPostC2cV4CallbackMutationKey() {
  return ['c2c', '/c2c/v4/callback', 'POST'] as const
}

export function getPostC2cV4CallbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.c2c.v4.callback.post>[0]
      options: Parameters<typeof client.c2c.v4.callback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostC2cV4CallbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4.callback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostC2cV4Callback<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.c2c.v4.callback.post>[0]
            options: Parameters<typeof client.c2c.v4.callback.post>[1]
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
  const mutationDefaults = getPostC2cV4CallbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getC2cV4ConnectorsQueryKey(
  options?: Parameters<typeof client.c2c.v4.connectors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/connectors', keyArgs] as const
}

export function getC2cV4ConnectorsQueryOptions(
  options?: Parameters<typeof client.c2c.v4.connectors.get>[0],
) {
  return {
    queryKey: getC2cV4ConnectorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4.connectors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4Connectors<
  TData = Extract<
    Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getC2cV4ConnectorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.c2c.v4.connectors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getC2cV4ConnectorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4.connectors.get({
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

export function getPostC2cV4ConnectorsMutationKey() {
  return ['c2c', '/c2c/v4/connectors', 'POST'] as const
}

export function getPostC2cV4ConnectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.c2c.v4.connectors.post>[0]
      options?: Parameters<typeof client.c2c.v4.connectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostC2cV4ConnectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4.connectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostC2cV4Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.c2c.v4.connectors.post>[0]
            options?: Parameters<typeof client.c2c.v4.connectors.post>[1]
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
  const mutationDefaults = getPostC2cV4ConnectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getC2cV4ConnectorsExtDevicesExternalDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.c2c.v4.connectors)['ext-devices']>[0]>,
  options?: Parameters<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'c2c',
    '/c2c/v4/connectors/ext-devices/{externalDeviceId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getC2cV4ConnectorsExtDevicesExternalDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.c2c.v4.connectors)['ext-devices']>[0]>,
  options?: Parameters<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>[0],
) {
  return {
    queryKey: computed(() => getC2cV4ConnectorsExtDevicesExternalDeviceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4.connectors['ext-devices'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4ConnectorsExtDevicesExternalDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.c2c.v4.connectors)['ext-devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getC2cV4ConnectorsExtDevicesExternalDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getC2cV4ConnectorsExtDevicesExternalDeviceIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4.connectors['ext-devices'](toValue(params)).get({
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

export function getC2cV4ConnectorsConnectorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
) {
  return ['c2c', '/c2c/v4/connectors/{connectorId}', toValue(params)] as const
}

export function getC2cV4ConnectorsConnectorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['get']>[0],
) {
  return {
    queryKey: computed(() => getC2cV4ConnectorsConnectorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4
        .connectors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4ConnectorsConnectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getC2cV4ConnectorsConnectorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getC2cV4ConnectorsConnectorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4
          .connectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutC2cV4ConnectorsConnectorIdMutationKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}', 'PUT'] as const
}

export function getPutC2cV4ConnectorsConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutC2cV4ConnectorsConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4.connectors(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutC2cV4ConnectorsConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[0]
            options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[1]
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
  const mutationDefaults = getPutC2cV4ConnectorsConnectorIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteC2cV4ConnectorsConnectorIdMutationKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}', 'DELETE'] as const
}

export function getDeleteC2cV4ConnectorsConnectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteC2cV4ConnectorsConnectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4.connectors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteC2cV4ConnectorsConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[1]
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
  const mutationDefaults = getDeleteC2cV4ConnectorsConnectorIdMutationOptions<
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

export function getC2cV4ConnectorsConnectorIdExtDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/connectors/{connectorId}/ext-devices', toValue(params), keyArgs] as const
}

export function getC2cV4ConnectorsConnectorIdExtDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getC2cV4ConnectorsConnectorIdExtDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4
        .connectors(toValue(params))
        ['ext-devices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4ConnectorsConnectorIdExtDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getC2cV4ConnectorsConnectorIdExtDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getC2cV4ConnectorsConnectorIdExtDevicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4
          .connectors(toValue(params))
          ['ext-devices'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostC2cV4ConnectorsConnectorIdExtDevicesMutationKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}/ext-devices', 'POST'] as const
}

export function getPostC2cV4ConnectorsConnectorIdExtDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostC2cV4ConnectorsConnectorIdExtDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4
        .connectors(toValue(params))
        ['ext-devices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostC2cV4ConnectorsConnectorIdExtDevices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']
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
  const mutationDefaults = getPostC2cV4ConnectorsConnectorIdExtDevicesMutationOptions<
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

export function getDeleteC2cV4ConnectorsConnectorIdExtDevicesBatchMutationKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}/ext-devices-batch', 'DELETE'] as const
}

export function getDeleteC2cV4ConnectorsConnectorIdExtDevicesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteC2cV4ConnectorsConnectorIdExtDevicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4
        .connectors(toValue(params))
        ['ext-devices-batch'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteC2cV4ConnectorsConnectorIdExtDevicesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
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
  const mutationDefaults = getDeleteC2cV4ConnectorsConnectorIdExtDevicesBatchMutationOptions<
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

export function getDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdMutationKey() {
  return [
    'c2c',
    '/c2c/v4/connectors/{connectorId}/ext-devices/{externalDeviceId}',
    'DELETE',
  ] as const
}

export function getDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4
        .connectors(toValue(params))
        ['ext-devices'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.connectors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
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
  const mutationDefaults =
    getDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getC2cV4DriversQueryKey(options?: Parameters<typeof client.c2c.v4.drivers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/drivers', keyArgs] as const
}

export function getC2cV4DriversQueryOptions(
  options?: Parameters<typeof client.c2c.v4.drivers.get>[0],
) {
  return {
    queryKey: getC2cV4DriversQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4.drivers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4Drivers<
  TData = Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
          ReturnType<typeof getC2cV4DriversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.c2c.v4.drivers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getC2cV4DriversQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4.drivers.get({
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

export function getPostC2cV4DriversDriverIdVerifyMutationKey() {
  return ['c2c', '/c2c/v4/drivers/{driverId}/verify', 'POST'] as const
}

export function getPostC2cV4DriversDriverIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.drivers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostC2cV4DriversDriverIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.c2c.v4
        .drivers(toValue(params))
        .verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostC2cV4DriversDriverIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.c2c.v4.drivers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[1]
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
  const mutationDefaults = getPostC2cV4DriversDriverIdVerifyMutationOptions<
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

export function getC2cV4HealthQueryKey() {
  return ['c2c', '/c2c/v4/health'] as const
}

export function getC2cV4HealthQueryOptions(
  options?: Parameters<typeof client.c2c.v4.health.get>[0],
) {
  return {
    queryKey: getC2cV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4Health<
  TData = Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
          ReturnType<typeof getC2cV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.c2c.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getC2cV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4.health.get({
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

export function getC2cV4VersionQueryKey() {
  return ['c2c', '/c2c/v4/version'] as const
}

export function getC2cV4VersionQueryOptions(
  options?: Parameters<typeof client.c2c.v4.version.get>[0],
) {
  return {
    queryKey: getC2cV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.c2c.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useC2cV4Version<
  TData = Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
          ReturnType<typeof getC2cV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.c2c.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getC2cV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.c2c.v4.version.get({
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

export function getDeviceAssociationsV2HealthQueryKey() {
  return ['device-associations', '/device-associations/v2/health'] as const
}

export function getDeviceAssociationsV2HealthQueryOptions(
  options?: Parameters<(typeof client)['device-associations']['v2']['health']['get']>[0],
) {
  return {
    queryKey: getDeviceAssociationsV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['device-associations'].v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeviceAssociationsV2Health<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceAssociationsV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['device-associations']['v2']['health']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeviceAssociationsV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['device-associations'].v2.health.get({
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

export function getDeviceAssociationsV2VersionQueryKey() {
  return ['device-associations', '/device-associations/v2/version'] as const
}

export function getDeviceAssociationsV2VersionQueryOptions(
  options?: Parameters<(typeof client)['device-associations']['v2']['version']['get']>[0],
) {
  return {
    queryKey: getDeviceAssociationsV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['device-associations'].v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeviceAssociationsV2Version<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceAssociationsV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['device-associations']['v2']['version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeviceAssociationsV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['device-associations'].v2.version.get({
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

export function getDeviceAssociationsV2TrackingIdGeofencesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-associations']['v2']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'device-associations',
    '/device-associations/v2/{trackingId}/geofences',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDeviceAssociationsV2TrackingIdGeofencesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-associations']['v2']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDeviceAssociationsV2TrackingIdGeofencesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['device-associations']
        .v2(toValue(params))
        .geofences.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeviceAssociationsV2TrackingIdGeofences<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['device-associations']['v2']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDeviceAssociationsV2TrackingIdGeofencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDeviceAssociationsV2TrackingIdGeofencesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['device-associations']
          .v2(toValue(params))
          .geofences.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsV3QueryKey(options?: Parameters<typeof client.events.v3.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3', keyArgs] as const
}

export function getEventsV3QueryOptions(options?: Parameters<typeof client.events.v3.get>[0]) {
  return {
    queryKey: getEventsV3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.v3.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsV3<
  TData = Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsV3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.v3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsV3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.v3.get({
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

export function getEventsV3HealthQueryKey() {
  return ['events', '/events/v3/health'] as const
}

export function getEventsV3HealthQueryOptions(
  options?: Parameters<typeof client.events.v3.health.get>[0],
) {
  return {
    queryKey: getEventsV3HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsV3Health<
  TData = Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsV3HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsV3HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.v3.health.get({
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

export function getEventsV3StatusesQueryKey(
  options?: Parameters<typeof client.events.v3.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3/statuses', keyArgs] as const
}

export function getEventsV3StatusesQueryOptions(
  options?: Parameters<typeof client.events.v3.statuses.get>[0],
) {
  return {
    queryKey: getEventsV3StatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.v3.statuses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsV3Statuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.events.v3.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.statuses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.events.v3.statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.events.v3.statuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsV3StatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.v3.statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsV3StatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.v3.statuses.get({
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

export function getEventsV3StatusesDeviceCountsQueryKey(
  options?: Parameters<typeof client.events.v3.statuses.deviceCounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3/statuses/deviceCounts', keyArgs] as const
}

export function getEventsV3StatusesDeviceCountsQueryOptions(
  options?: Parameters<typeof client.events.v3.statuses.deviceCounts.get>[0],
) {
  return {
    queryKey: getEventsV3StatusesDeviceCountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.v3.statuses.deviceCounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsV3StatusesDeviceCounts<
  TData = Extract<
    Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsV3StatusesDeviceCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.v3.statuses.deviceCounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsV3StatusesDeviceCountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.v3.statuses.deviceCounts.get({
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

export function getEventsV3VersionQueryKey() {
  return ['events', '/events/v3/version'] as const
}

export function getEventsV3VersionQueryOptions(
  options?: Parameters<typeof client.events.v3.version.get>[0],
) {
  return {
    queryKey: getEventsV3VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.v3.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsV3Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.events.v3.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.events.v3.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.events.v3.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsV3VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.v3.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsV3VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.v3.version.get({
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

export function getEventsV3TrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.events.v3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3/{trackingId}', toValue(params), keyArgs] as const
}

export function getEventsV3TrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.events.v3>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsV3TrackingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events
        .v3(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsV3TrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsV3TrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsV3TrackingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events
          .v3(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGeofenceAssociationsV2HealthQueryKey() {
  return ['geofence-associations', '/geofence-associations/v2/health'] as const
}

export function getGeofenceAssociationsV2HealthQueryOptions(
  options?: Parameters<(typeof client)['geofence-associations']['v2']['health']['get']>[0],
) {
  return {
    queryKey: getGeofenceAssociationsV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['geofence-associations'].v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeofenceAssociationsV2Health<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeofenceAssociationsV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['geofence-associations']['v2']['health']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeofenceAssociationsV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['geofence-associations'].v2.health.get({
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

export function getGeofenceAssociationsV2VersionQueryKey() {
  return ['geofence-associations', '/geofence-associations/v2/version'] as const
}

export function getGeofenceAssociationsV2VersionQueryOptions(
  options?: Parameters<(typeof client)['geofence-associations']['v2']['version']['get']>[0],
) {
  return {
    queryKey: getGeofenceAssociationsV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['geofence-associations'].v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeofenceAssociationsV2Version<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeofenceAssociationsV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['geofence-associations']['v2']['version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeofenceAssociationsV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['geofence-associations'].v2.version.get({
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

export function getGeofenceAssociationsV2GeofenceIdDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'geofence-associations',
    '/geofence-associations/v2/{geofenceId}/devices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getGeofenceAssociationsV2GeofenceIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getGeofenceAssociationsV2GeofenceIdDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['geofence-associations']
        .v2(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGeofenceAssociationsV2GeofenceIdDevices<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getGeofenceAssociationsV2GeofenceIdDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getGeofenceAssociationsV2GeofenceIdDevicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['geofence-associations']
          .v2(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGeofenceAssociationsV2GeofenceIdTrackingIdMutationKey() {
  return [
    'geofence-associations',
    '/geofence-associations/v2/{geofenceId}/{trackingId}',
    'PUT',
  ] as const
}

export function getPutGeofenceAssociationsV2GeofenceIdTrackingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['geofence-associations']['v2']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGeofenceAssociationsV2GeofenceIdTrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['geofence-associations']
        .v2(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGeofenceAssociationsV2GeofenceIdTrackingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['geofence-associations']['v2']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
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
  const mutationDefaults = getPutGeofenceAssociationsV2GeofenceIdTrackingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGeofenceAssociationsV2GeofenceIdTrackingIdMutationKey() {
  return [
    'geofence-associations',
    '/geofence-associations/v2/{geofenceId}/{trackingId}',
    'DELETE',
  ] as const
}

export function getDeleteGeofenceAssociationsV2GeofenceIdTrackingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['geofence-associations']['v2']>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGeofenceAssociationsV2GeofenceIdTrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['geofence-associations']
        .v2(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGeofenceAssociationsV2GeofenceIdTrackingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['geofence-associations']['v2']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['geofence-associations']['v2']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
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
  const mutationDefaults = getDeleteGeofenceAssociationsV2GeofenceIdTrackingIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGeofencesV2QueryKey(options?: Parameters<typeof client.geofences.v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geofences', '/geofences/v2', keyArgs] as const
}

export function getGeofencesV2QueryOptions(
  options?: Parameters<typeof client.geofences.v2.get>[0],
) {
  return {
    queryKey: getGeofencesV2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.geofences.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeofencesV2<
  TData = Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
          ReturnType<typeof getGeofencesV2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geofences.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeofencesV2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.geofences.v2.get({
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

export function getPostGeofencesV2MutationKey() {
  return ['geofences', '/geofences/v2', 'POST'] as const
}

export function getPostGeofencesV2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.geofences.v2.post>[0]
      options?: Parameters<typeof client.geofences.v2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencesV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences.v2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.geofences.v2.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.geofences.v2.post>[0]
            options?: Parameters<typeof client.geofences.v2.post>[1]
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
  const mutationDefaults = getPostGeofencesV2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGeofencesV2MutationKey() {
  return ['geofences', '/geofences/v2', 'DELETE'] as const
}

export function getDeleteGeofencesV2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.geofences.v2.delete>[0]
      options: Parameters<typeof client.geofences.v2.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGeofencesV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences.v2.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGeofencesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.geofences.v2.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.geofences.v2.delete>[0]
            options: Parameters<typeof client.geofences.v2.delete>[1]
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
  const mutationDefaults = getDeleteGeofencesV2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGeofencesV2HealthQueryKey() {
  return ['geofences', '/geofences/v2/health'] as const
}

export function getGeofencesV2HealthQueryOptions(
  options?: Parameters<typeof client.geofences.v2.health.get>[0],
) {
  return {
    queryKey: getGeofencesV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.geofences.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeofencesV2Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.geofences.v2.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.geofences.v2.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.geofences.v2.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeofencesV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geofences.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeofencesV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.geofences.v2.health.get({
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

export function getPostGeofencesV2TrainingTestMutationKey() {
  return ['geofences', '/geofences/v2/trainingTest', 'POST'] as const
}

export function getPostGeofencesV2TrainingTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.geofences.v2.trainingTest.post>[0]
      options?: Parameters<typeof client.geofences.v2.trainingTest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencesV2TrainingTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences.v2.trainingTest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencesV2TrainingTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.geofences.v2.trainingTest.post>[0]
            options?: Parameters<typeof client.geofences.v2.trainingTest.post>[1]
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
  const mutationDefaults = getPostGeofencesV2TrainingTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGeofencesV2VersionQueryKey() {
  return ['geofences', '/geofences/v2/version'] as const
}

export function getGeofencesV2VersionQueryOptions(
  options?: Parameters<typeof client.geofences.v2.version.get>[0],
) {
  return {
    queryKey: getGeofencesV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.geofences.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGeofencesV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.geofences.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.geofences.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.geofences.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeofencesV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.geofences.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGeofencesV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.geofences.v2.version.get({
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

export function getGeofencesV2GeofenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.geofences.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geofences', '/geofences/v2/{geofenceId}', toValue(params), keyArgs] as const
}

export function getGeofencesV2GeofenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.geofences.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getGeofencesV2GeofenceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.geofences
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGeofencesV2GeofenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGeofencesV2GeofenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.geofences.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGeofencesV2GeofenceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.geofences
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutGeofencesV2GeofenceIdMutationKey() {
  return ['geofences', '/geofences/v2/{geofenceId}', 'PUT'] as const
}

export function getPutGeofencesV2GeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.geofences.v2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.geofences.v2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGeofencesV2GeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences.v2(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGeofencesV2GeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.geofences.v2>['put']>[0]
            options?: Parameters<ReturnType<typeof client.geofences.v2>['put']>[1]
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
  const mutationDefaults = getPutGeofencesV2GeofenceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteGeofencesV2GeofenceIdMutationKey() {
  return ['geofences', '/geofences/v2/{geofenceId}', 'DELETE'] as const
}

export function getDeleteGeofencesV2GeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGeofencesV2GeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGeofencesV2GeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[1]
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
  const mutationDefaults = getDeleteGeofencesV2GeofenceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostGeofencesV2GeofenceIdPoiTrainingMutationKey() {
  return ['geofences', '/geofences/v2/{geofenceId}/poiTraining', 'POST'] as const
}

export function getPostGeofencesV2GeofenceIdPoiTrainingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[0]
      options?: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencesV2GeofenceIdPoiTrainingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofences
        .v2(toValue(params))
        .poiTraining.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencesV2GeofenceIdPoiTraining<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.geofences.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[0]
            options?: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[1]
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
  const mutationDefaults = getPostGeofencesV2GeofenceIdPoiTrainingMutationOptions<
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

export function getLabelsV4HealthQueryKey() {
  return ['labels', '/labels/v4/health'] as const
}

export function getLabelsV4HealthQueryOptions(
  options?: Parameters<typeof client.labels.v4.health.get>[0],
) {
  return {
    queryKey: getLabelsV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsV4Health<
  TData = Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
          ReturnType<typeof getLabelsV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLabelsV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels.v4.health.get({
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

export function getLabelsV4VersionQueryKey() {
  return ['labels', '/labels/v4/version'] as const
}

export function getLabelsV4VersionQueryOptions(
  options?: Parameters<typeof client.labels.v4.version.get>[0],
) {
  return {
    queryKey: getLabelsV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsV4Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.labels.v4.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.labels.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.labels.v4.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.labels.v4.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.labels.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLabelsV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels.v4.version.get({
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

export function getLabelsV4ResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.labels.v4>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/v4/{resourceType}', toValue(params), keyArgs] as const
}

export function getLabelsV4ResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.labels.v4>['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsV4ResourceTypeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels
        .v4(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsV4ResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsV4ResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelsV4ResourceTypeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels
          .v4(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLabelsV4ResourceTypeKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
) {
  return ['labels', '/labels/v4/{resourceType}/keys', toValue(params)] as const
}

export function getLabelsV4ResourceTypeKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.labels.v4>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsV4ResourceTypeKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels
        .v4(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsV4ResourceTypeKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsV4ResourceTypeKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.labels.v4>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelsV4ResourceTypeKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels
          .v4(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLabelsV4ResourceTypeKeysKeyValuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>['keys']>[0]>,
) {
  return [
    'labels',
    '/labels/v4/{resourceType}/keys/{key}/values',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLabelsV4ResourceTypeKeysKeyValuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>['keys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsV4ResourceTypeKeysKeyValuesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels
        .v4(toValue(params))
        .keys(toValue(params2))
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsV4ResourceTypeKeysKeyValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>['keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsV4ResourceTypeKeysKeyValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLabelsV4ResourceTypeKeysKeyValuesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels
          .v4(toValue(params))
          .keys(toValue(params2))
          .values.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLabelsV4ResourceTypeResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'labels',
    '/labels/v4/{resourceType}/{resourceId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLabelsV4ResourceTypeResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['get']>[0],
) {
  return {
    queryKey: computed(() => getLabelsV4ResourceTypeResourceIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.labels
        .v4(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLabelsV4ResourceTypeResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLabelsV4ResourceTypeResourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLabelsV4ResourceTypeResourceIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.labels
          .v4(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLabelsV4ResourceTypeResourceIdMutationKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}', 'DELETE'] as const
}

export function getDeleteLabelsV4ResourceTypeResourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsV4ResourceTypeResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels
        .v4(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsV4ResourceTypeResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[1]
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
  const mutationDefaults = getDeleteLabelsV4ResourceTypeResourceIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLabelsV4ResourceTypeResourceIdBatchMutationKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/batch', 'PUT'] as const
}

export function getPutLabelsV4ResourceTypeResourceIdBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsV4ResourceTypeResourceIdBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels
        .v4(toValue(params))(toValue(params2))
        .batch.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsV4ResourceTypeResourceIdBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[1]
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
  const mutationDefaults = getPutLabelsV4ResourceTypeResourceIdBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLabelsV4ResourceTypeResourceIdKeyMutationKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/{key}', 'DELETE'] as const
}

export function getDeleteLabelsV4ResourceTypeResourceIdKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsV4ResourceTypeResourceIdKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels
        .v4(toValue(params))(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsV4ResourceTypeResourceIdKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']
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
  const mutationDefaults = getDeleteLabelsV4ResourceTypeResourceIdKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLabelsV4ResourceTypeResourceIdKeyValueMutationKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/{key}/{value}', 'PUT'] as const
}

export function getPutLabelsV4ResourceTypeResourceIdKeyValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLabelsV4ResourceTypeResourceIdKeyValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels
        .v4(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLabelsV4ResourceTypeResourceIdKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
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
  const mutationDefaults = getPutLabelsV4ResourceTypeResourceIdKeyValueMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLabelsV4ResourceTypeResourceIdKeyValueMutationKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/{key}/{value}', 'DELETE'] as const
}

export function getDeleteLabelsV4ResourceTypeResourceIdKeyValueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLabelsV4ResourceTypeResourceIdKeyValueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.labels
        .v4(toValue(params))(toValue(params2))(toValue(params3))(toValue(params4))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLabelsV4ResourceTypeResourceIdKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.labels.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.labels.v4>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0]>,
  params4: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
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
  const mutationDefaults = getDeleteLabelsV4ResourceTypeResourceIdKeyValueMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLargedataV4MutationKey() {
  return ['largedata', '/largedata/v4', 'POST'] as const
}

export function getPostLargedataV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.largedata.v4.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.largedata.v4.post>[0]
      options?: Parameters<typeof client.largedata.v4.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLargedataV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.largedata.v4.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLargedataV4<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.largedata.v4.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.largedata.v4.post>[0]
            options?: Parameters<typeof client.largedata.v4.post>[1]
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
  const mutationDefaults = getPostLargedataV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLargedataV4DevicesTrackingIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'largedata',
    '/largedata/v4/devices/{trackingId}/metadata',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLargedataV4DevicesTrackingIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getLargedataV4DevicesTrackingIdMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.largedata.v4
        .devices(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLargedataV4DevicesTrackingIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLargedataV4DevicesTrackingIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLargedataV4DevicesTrackingIdMetadataQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.largedata.v4
          .devices(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLargedataV4HealthQueryKey() {
  return ['largedata', '/largedata/v4/health'] as const
}

export function getLargedataV4HealthQueryOptions(
  options?: Parameters<typeof client.largedata.v4.health.get>[0],
) {
  return {
    queryKey: getLargedataV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.largedata.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLargedataV4Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.largedata.v4.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.largedata.v4.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.largedata.v4.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLargedataV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.largedata.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLargedataV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.largedata.v4.health.get({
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

export function getLargedataV4VersionQueryKey() {
  return ['largedata', '/largedata/v4/version'] as const
}

export function getLargedataV4VersionQueryOptions(
  options?: Parameters<typeof client.largedata.v4.version.get>[0],
) {
  return {
    queryKey: getLargedataV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.largedata.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLargedataV4Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.largedata.v4.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.largedata.v4.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.largedata.v4.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLargedataV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.largedata.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLargedataV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.largedata.v4.version.get({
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

export function getPostLargedataV4DataIdMutationKey() {
  return ['largedata', '/largedata/v4/{dataId}', 'POST'] as const
}

export function getPostLargedataV4DataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[0]
      options?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLargedataV4DataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.largedata.v4(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLargedataV4DataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[0]
            options?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[1]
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
  const mutationDefaults = getPostLargedataV4DataIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLargedataV4DataIdMutationKey() {
  return ['largedata', '/largedata/v4/{dataId}', 'DELETE'] as const
}

export function getDeleteLargedataV4DataIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLargedataV4DataIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.largedata.v4(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLargedataV4DataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[1]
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
  const mutationDefaults = getDeleteLargedataV4DataIdMutationOptions<TError, TOnMutateResult>(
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

export function getLargedataV4DataIdDataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['largedata', '/largedata/v4/{dataId}/data', toValue(params), keyArgs] as const
}

export function getLargedataV4DataIdDataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4>['data']['get']>[0],
) {
  return {
    queryKey: computed(() => getLargedataV4DataIdDataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.largedata
        .v4(toValue(params))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLargedataV4DataIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLargedataV4DataIdDataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.largedata.v4>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLargedataV4DataIdDataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.largedata
          .v4(toValue(params))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLargedataV4DataIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
) {
  return ['largedata', '/largedata/v4/{dataId}/metadata', toValue(params)] as const
}

export function getLargedataV4DataIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getLargedataV4DataIdMetadataQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.largedata
        .v4(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLargedataV4DataIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLargedataV4DataIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.largedata.v4>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLargedataV4DataIdMetadataQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.largedata
          .v4(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLargedataV4DataIdPartsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4>['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['largedata', '/largedata/v4/{dataId}/parts', toValue(params), keyArgs] as const
}

export function getLargedataV4DataIdPartsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.largedata.v4>['parts']['get']>[0],
) {
  return {
    queryKey: computed(() => getLargedataV4DataIdPartsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.largedata
        .v4(toValue(params))
        .parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLargedataV4DataIdParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLargedataV4DataIdPartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.largedata.v4>['parts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLargedataV4DataIdPartsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.largedata
          .v4(toValue(params))
          .parts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLargedataV4DataIdPartsPartNumberMutationKey() {
  return ['largedata', '/largedata/v4/{dataId}/parts/{partNumber}', 'PUT'] as const
}

export function getPutLargedataV4DataIdPartsPartNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.largedata.v4>['parts']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLargedataV4DataIdPartsPartNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.largedata
        .v4(toValue(params))
        .parts(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLargedataV4DataIdPartsPartNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.largedata.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.largedata.v4>['parts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']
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
  const mutationDefaults = getPutLargedataV4DataIdPartsPartNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLocationsV4QueryKey(options?: Parameters<typeof client.locations.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['locations', '/locations/v4', keyArgs] as const
}

export function getLocationsV4QueryOptions(
  options?: Parameters<typeof client.locations.v4.get>[0],
) {
  return {
    queryKey: getLocationsV4QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locations.v4.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocationsV4<
  TData = Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
          ReturnType<typeof getLocationsV4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.v4.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocationsV4QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locations.v4.get({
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

export function getPostLocationsV4MutationKey() {
  return ['locations', '/locations/v4', 'POST'] as const
}

export function getPostLocationsV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.locations.v4.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.locations.v4.post>[0]
      options?: Parameters<typeof client.locations.v4.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationsV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations.v4.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLocationsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.locations.v4.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.locations.v4.post>[0]
            options?: Parameters<typeof client.locations.v4.post>[1]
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
  const mutationDefaults = getPostLocationsV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLocationsV4MutationKey() {
  return ['locations', '/locations/v4', 'DELETE'] as const
}

export function getDeleteLocationsV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.locations.v4.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.locations.v4.delete>[0]
      options: Parameters<typeof client.locations.v4.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLocationsV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations.v4.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLocationsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.locations.v4.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.locations.v4.delete>[0]
            options: Parameters<typeof client.locations.v4.delete>[1]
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
  const mutationDefaults = getDeleteLocationsV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLocationsV4HealthQueryKey() {
  return ['locations', '/locations/v4/health'] as const
}

export function getLocationsV4HealthQueryOptions(
  options?: Parameters<typeof client.locations.v4.health.get>[0],
) {
  return {
    queryKey: getLocationsV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locations.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocationsV4Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.locations.v4.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.locations.v4.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.locations.v4.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocationsV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocationsV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locations.v4.health.get({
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

export function getLocationsV4VersionQueryKey() {
  return ['locations', '/locations/v4/version'] as const
}

export function getLocationsV4VersionQueryOptions(
  options?: Parameters<typeof client.locations.v4.version.get>[0],
) {
  return {
    queryKey: getLocationsV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locations.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLocationsV4Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.locations.v4.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.locations.v4.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.locations.v4.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocationsV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLocationsV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locations.v4.version.get({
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

export function getLocationsV4LocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>,
) {
  return ['locations', '/locations/v4/{locationId}', toValue(params)] as const
}

export function getLocationsV4LocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.locations.v4>['get']>[0],
) {
  return {
    queryKey: computed(() => getLocationsV4LocationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.locations
        .v4(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLocationsV4LocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLocationsV4LocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locations.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLocationsV4LocationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.locations
          .v4(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLocationsV4LocationIdMutationKey() {
  return ['locations', '/locations/v4/{locationId}', 'PUT'] as const
}

export function getPutLocationsV4LocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.locations.v4>['put']>[0]
      options?: Parameters<ReturnType<typeof client.locations.v4>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLocationsV4LocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations.v4(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLocationsV4LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.locations.v4>['put']>[0]
            options?: Parameters<ReturnType<typeof client.locations.v4>['put']>[1]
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
  const mutationDefaults = getPutLocationsV4LocationIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteLocationsV4LocationIdMutationKey() {
  return ['locations', '/locations/v4/{locationId}', 'DELETE'] as const
}

export function getDeleteLocationsV4LocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLocationsV4LocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.locations.v4(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLocationsV4LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.locations.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[1]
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
  const mutationDefaults = getDeleteLocationsV4LocationIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostMetadataV2DevicesBatchMutationKey() {
  return ['metadata', '/metadata/v2/devices/batch', 'POST'] as const
}

export function getPostMetadataV2DevicesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.v2.devices.batch.post>[0]
      options?: Parameters<typeof client.metadata.v2.devices.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataV2DevicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2.devices.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetadataV2DevicesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.v2.devices.batch.post>[0]
            options?: Parameters<typeof client.metadata.v2.devices.batch.post>[1]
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
  const mutationDefaults = getPostMetadataV2DevicesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetadataV2DevicesTrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>,
) {
  return ['metadata', '/metadata/v2/devices/{trackingId}', toValue(params)] as const
}

export function getMetadataV2DevicesTrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetadataV2DevicesTrackingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.v2
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataV2DevicesTrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataV2DevicesTrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetadataV2DevicesTrackingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.v2
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMetadataV2DevicesTrackingIdMutationKey() {
  return ['metadata', '/metadata/v2/devices/{trackingId}', 'PUT'] as const
}

export function getPutMetadataV2DevicesTrackingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMetadataV2DevicesTrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2.devices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMetadataV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[1]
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
  const mutationDefaults = getPutMetadataV2DevicesTrackingIdMutationOptions<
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

export function getDeleteMetadataV2DevicesTrackingIdMutationKey() {
  return ['metadata', '/metadata/v2/devices/{trackingId}', 'DELETE'] as const
}

export function getDeleteMetadataV2DevicesTrackingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataV2DevicesTrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2
        .devices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetadataV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[1]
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
  const mutationDefaults = getDeleteMetadataV2DevicesTrackingIdMutationOptions<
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

export function getPostMetadataV2GeofencesBatchMutationKey() {
  return ['metadata', '/metadata/v2/geofences/batch', 'POST'] as const
}

export function getPostMetadataV2GeofencesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.v2.geofences.batch.post>[0]
      options?: Parameters<typeof client.metadata.v2.geofences.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataV2GeofencesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2.geofences.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetadataV2GeofencesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.v2.geofences.batch.post>[0]
            options?: Parameters<typeof client.metadata.v2.geofences.batch.post>[1]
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
  const mutationDefaults = getPostMetadataV2GeofencesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetadataV2GeofencesGeofenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>,
) {
  return ['metadata', '/metadata/v2/geofences/{geofenceId}', toValue(params)] as const
}

export function getMetadataV2GeofencesGeofenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetadataV2GeofencesGeofenceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.v2
        .geofences(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataV2GeofencesGeofenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataV2GeofencesGeofenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetadataV2GeofencesGeofenceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.v2
          .geofences(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMetadataV2GeofencesGeofenceIdMutationKey() {
  return ['metadata', '/metadata/v2/geofences/{geofenceId}', 'PUT'] as const
}

export function getPutMetadataV2GeofencesGeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMetadataV2GeofencesGeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2.geofences(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMetadataV2GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[1]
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
  const mutationDefaults = getPutMetadataV2GeofencesGeofenceIdMutationOptions<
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

export function getDeleteMetadataV2GeofencesGeofenceIdMutationKey() {
  return ['metadata', '/metadata/v2/geofences/{geofenceId}', 'DELETE'] as const
}

export function getDeleteMetadataV2GeofencesGeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataV2GeofencesGeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2
        .geofences(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetadataV2GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.geofences>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[1]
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
  const mutationDefaults = getDeleteMetadataV2GeofencesGeofenceIdMutationOptions<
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

export function getMetadataV2HealthQueryKey() {
  return ['metadata', '/metadata/v2/health'] as const
}

export function getMetadataV2HealthQueryOptions(
  options?: Parameters<typeof client.metadata.v2.health.get>[0],
) {
  return {
    queryKey: getMetadataV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataV2Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.v2.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetadataV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.v2.health.get({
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

export function getPostMetadataV2SensorRulesBatchMutationKey() {
  return ['metadata', '/metadata/v2/sensorRules/batch', 'POST'] as const
}

export function getPostMetadataV2SensorRulesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[0]
      options?: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataV2SensorRulesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2.sensorRules.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetadataV2SensorRulesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[0]
            options?: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[1]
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
  const mutationDefaults = getPostMetadataV2SensorRulesBatchMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetadataV2SensorRulesSensorRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>,
) {
  return ['metadata', '/metadata/v2/sensorRules/{sensorRuleId}', toValue(params)] as const
}

export function getMetadataV2SensorRulesSensorRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>,
  options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['get']>[0],
) {
  return {
    queryKey: computed(() => getMetadataV2SensorRulesSensorRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.v2
        .sensorRules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataV2SensorRulesSensorRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataV2SensorRulesSensorRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMetadataV2SensorRulesSensorRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.v2
          .sensorRules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutMetadataV2SensorRulesSensorRuleIdMutationKey() {
  return ['metadata', '/metadata/v2/sensorRules/{sensorRuleId}', 'PUT'] as const
}

export function getPutMetadataV2SensorRulesSensorRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMetadataV2SensorRulesSensorRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2
        .sensorRules(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMetadataV2SensorRulesSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[1]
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
  const mutationDefaults = getPutMetadataV2SensorRulesSensorRuleIdMutationOptions<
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

export function getDeleteMetadataV2SensorRulesSensorRuleIdMutationKey() {
  return ['metadata', '/metadata/v2/sensorRules/{sensorRuleId}', 'DELETE'] as const
}

export function getDeleteMetadataV2SensorRulesSensorRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataV2SensorRulesSensorRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v2
        .sensorRules(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetadataV2SensorRulesSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.metadata.v2.sensorRules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[1]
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
  const mutationDefaults = getDeleteMetadataV2SensorRulesSensorRuleIdMutationOptions<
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

export function getMetadataV2VersionQueryKey() {
  return ['metadata', '/metadata/v2/version'] as const
}

export function getMetadataV2VersionQueryOptions(
  options?: Parameters<typeof client.metadata.v2.version.get>[0],
) {
  return {
    queryKey: getMetadataV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.metadata.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMetadataV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.metadata.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.metadata.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMetadataV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metadata.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMetadataV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.metadata.v2.version.get({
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

export function getNotificationsV3HealthQueryKey() {
  return ['notifications', '/notifications/v3/health'] as const
}

export function getNotificationsV3HealthQueryOptions(
  options?: Parameters<typeof client.notifications.v3.health.get>[0],
) {
  return {
    queryKey: getNotificationsV3HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsV3Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsV3HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsV3HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.v3.health.get({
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

export function getNotificationsV3RegistrationChannelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>,
) {
  return ['notifications', '/notifications/v3/registration/{channelId}', toValue(params)] as const
}

export function getNotificationsV3RegistrationChannelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>,
  options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['get']>[0],
) {
  return {
    queryKey: computed(() => getNotificationsV3RegistrationChannelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.v3
        .registration(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsV3RegistrationChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsV3RegistrationChannelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNotificationsV3RegistrationChannelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.v3
          .registration(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutNotificationsV3RegistrationChannelIdMutationKey() {
  return ['notifications', '/notifications/v3/registration/{channelId}', 'PUT'] as const
}

export function getPutNotificationsV3RegistrationChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[0]
      options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsV3RegistrationChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.v3
        .registration(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsV3RegistrationChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[1]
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
  const mutationDefaults = getPutNotificationsV3RegistrationChannelIdMutationOptions<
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

export function getDeleteNotificationsV3RegistrationChannelIdMutationKey() {
  return ['notifications', '/notifications/v3/registration/{channelId}', 'DELETE'] as const
}

export function getDeleteNotificationsV3RegistrationChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsV3RegistrationChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.v3
        .registration(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsV3RegistrationChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.notifications.v3.registration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.notifications.v3.registration>['delete']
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
  const mutationDefaults = getDeleteNotificationsV3RegistrationChannelIdMutationOptions<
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

export function getNotificationsV3RegistrationsQueryKey(
  options?: Parameters<typeof client.notifications.v3.registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/v3/registrations', keyArgs] as const
}

export function getNotificationsV3RegistrationsQueryOptions(
  options?: Parameters<typeof client.notifications.v3.registrations.get>[0],
) {
  return {
    queryKey: getNotificationsV3RegistrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.v3.registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsV3Registrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsV3RegistrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.v3.registrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsV3RegistrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.v3.registrations.get({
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

export function getPostNotificationsV3RegistrationsMutationKey() {
  return ['notifications', '/notifications/v3/registrations', 'POST'] as const
}

export function getPostNotificationsV3RegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.v3.registrations.post>[0]
      options?: Parameters<typeof client.notifications.v3.registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsV3RegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.v3.registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsV3Registrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.notifications.v3.registrations.post>[0]
            options?: Parameters<typeof client.notifications.v3.registrations.post>[1]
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
  const mutationDefaults = getPostNotificationsV3RegistrationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNotificationsV3RegistrationsMutationKey() {
  return ['notifications', '/notifications/v3/registrations', 'DELETE'] as const
}

export function getDeleteNotificationsV3RegistrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.notifications.v3.registrations.delete>[0]
      options: Parameters<typeof client.notifications.v3.registrations.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsV3RegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.v3.registrations.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNotificationsV3Registrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.notifications.v3.registrations.delete>[0]
            options: Parameters<typeof client.notifications.v3.registrations.delete>[1]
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
  const mutationDefaults = getDeleteNotificationsV3RegistrationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNotificationsV3VersionQueryKey() {
  return ['notifications', '/notifications/v3/version'] as const
}

export function getNotificationsV3VersionQueryOptions(
  options?: Parameters<typeof client.notifications.v3.version.get>[0],
) {
  return {
    queryKey: getNotificationsV3VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.notifications.v3.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNotificationsV3Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.v3.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNotificationsV3VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.notifications.v3.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNotificationsV3VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.notifications.v3.version.get({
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

export function getRegistryV2DevicesDeviceOrExternalIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>,
) {
  return ['registry', '/registry/v2/devices/{deviceOrExternalId}', toValue(params)] as const
}

export function getRegistryV2DevicesDeviceOrExternalIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistryV2DevicesDeviceOrExternalIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry.v2
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2DevicesDeviceOrExternalId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2DevicesDeviceOrExternalIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registry.v2.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistryV2DevicesDeviceOrExternalIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry.v2
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRegistryV2DevicesDeviceOrExternalIdMutationKey() {
  return ['registry', '/registry/v2/devices/{deviceOrExternalId}', 'PUT'] as const
}

export function getPutRegistryV2DevicesDeviceOrExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRegistryV2DevicesDeviceOrExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registry.v2.devices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRegistryV2DevicesDeviceOrExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[1]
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
  const mutationDefaults = getPutRegistryV2DevicesDeviceOrExternalIdMutationOptions<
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

export function getDeleteRegistryV2DevicesDeviceOrExternalIdMutationKey() {
  return ['registry', '/registry/v2/devices/{deviceOrExternalId}', 'DELETE'] as const
}

export function getDeleteRegistryV2DevicesDeviceOrExternalIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegistryV2DevicesDeviceOrExternalIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registry.v2
        .devices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegistryV2DevicesDeviceOrExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[1]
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
  const mutationDefaults = getDeleteRegistryV2DevicesDeviceOrExternalIdMutationOptions<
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

export function getRegistryV2HealthQueryKey() {
  return ['registry', '/registry/v2/health'] as const
}

export function getRegistryV2HealthQueryOptions(
  options?: Parameters<typeof client.registry.v2.health.get>[0],
) {
  return {
    queryKey: getRegistryV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.registry.v2.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.registry.v2.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.registry.v2.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registry.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistryV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry.v2.health.get({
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

export function getRegistryV2LicensesQueryKey(
  options?: Parameters<typeof client.registry.v2.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registry', '/registry/v2/licenses', keyArgs] as const
}

export function getRegistryV2LicensesQueryOptions(
  options?: Parameters<typeof client.registry.v2.licenses.get>[0],
) {
  return {
    queryKey: getRegistryV2LicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry.v2.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2Licenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.registry.v2.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.registry.v2.licenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.registry.v2.licenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2LicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registry.v2.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistryV2LicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry.v2.licenses.get({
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

export function getRegistryV2VersionQueryKey() {
  return ['registry', '/registry/v2/version'] as const
}

export function getRegistryV2VersionQueryOptions(
  options?: Parameters<typeof client.registry.v2.version.get>[0],
) {
  return {
    queryKey: getRegistryV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.registry.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.registry.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.registry.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.registry.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistryV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry.v2.version.get({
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

export function getRegistryV2AppIdDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registry', '/registry/v2/{appId}/devices', toValue(params), keyArgs] as const
}

export function getRegistryV2AppIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistryV2AppIdDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry
        .v2(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2AppIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2AppIdDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistryV2AppIdDevicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry
          .v2(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRegistryV2AppIdDevicesMutationKey() {
  return ['registry', '/registry/v2/{appId}/devices', 'POST'] as const
}

export function getPostRegistryV2AppIdDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistryV2AppIdDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registry.v2(toValue(params)).devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistryV2AppIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[1]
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
  const mutationDefaults = getPostRegistryV2AppIdDevicesMutationOptions<TError, TOnMutateResult>(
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

export function getRegistryV2AppIdLicenseCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
) {
  return ['registry', '/registry/v2/{appId}/licenseCount', toValue(params)] as const
}

export function getRegistryV2AppIdLicenseCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['licenseCount']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistryV2AppIdLicenseCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry
        .v2(toValue(params))
        .licenseCount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2AppIdLicenseCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2AppIdLicenseCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registry.v2>['licenseCount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistryV2AppIdLicenseCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry
          .v2(toValue(params))
          .licenseCount.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostRegistryV2AppIdOneDeviceMutationKey() {
  return ['registry', '/registry/v2/{appId}/one-device', 'POST'] as const
}

export function getPostRegistryV2AppIdOneDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistryV2AppIdOneDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registry
        .v2(toValue(params))
        ['one-device'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistryV2AppIdOneDevice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[1]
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
  const mutationDefaults = getPostRegistryV2AppIdOneDeviceMutationOptions<TError, TOnMutateResult>(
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

export function getRegistryV2JobIdResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registry', '/registry/v2/{jobId}/results', toValue(params), keyArgs] as const
}

export function getRegistryV2JobIdResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistryV2JobIdResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry
        .v2(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2JobIdResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2JobIdResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registry.v2>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistryV2JobIdResultsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry
          .v2(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistryV2JobIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
) {
  return ['registry', '/registry/v2/{jobId}/status', toValue(params)] as const
}

export function getRegistryV2JobIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistryV2JobIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry
        .v2(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2JobIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2JobIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registry.v2>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistryV2JobIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry
          .v2(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRegistryV2TrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
) {
  return ['registry', '/registry/v2/{trackingId}', toValue(params)] as const
}

export function getRegistryV2TrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.registry.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getRegistryV2TrackingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registry
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRegistryV2TrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistryV2TrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.registry.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRegistryV2TrackingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registry
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteRegistryV2TrackingIdMutationKey() {
  return ['registry', '/registry/v2/{trackingId}', 'DELETE'] as const
}

export function getDeleteRegistryV2TrackingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRegistryV2TrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registry.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRegistryV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[1]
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
  const mutationDefaults = getDeleteRegistryV2TrackingIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostRegistryV4ResourcesResourceTypeFindMutationKey() {
  return ['registry', '/registry/v4/resources/{resourceType}/find', 'POST'] as const
}

export function getPostRegistryV4ResourcesResourceTypeFindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.registry.v4.resources>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[0]
      options?: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistryV4ResourcesResourceTypeFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registry.v4
        .resources(toValue(params))
        .find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistryV4ResourcesResourceTypeFind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.registry.v4.resources>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[1]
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
  const mutationDefaults = getPostRegistryV4ResourcesResourceTypeFindMutationOptions<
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

export function getPostReportsV4MutationKey() {
  return ['reports', '/reports/v4', 'POST'] as const
}

export function getPostReportsV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.v4.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.v4.post>[0]
      options?: Parameters<typeof client.reports.v4.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.v4.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.v4.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.v4.post>[0]
            options?: Parameters<typeof client.reports.v4.post>[1]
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
  const mutationDefaults = getPostReportsV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportsV4HealthQueryKey() {
  return ['reports', '/reports/v4/health'] as const
}

export function getReportsV4HealthQueryOptions(
  options?: Parameters<typeof client.reports.v4.health.get>[0],
) {
  return {
    queryKey: getReportsV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsV4Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.v4.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.v4.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reports.v4.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.v4.health.get({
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

export function getReportsV4VersionQueryKey() {
  return ['reports', '/reports/v4/version'] as const
}

export function getReportsV4VersionQueryOptions(
  options?: Parameters<typeof client.reports.v4.version.get>[0],
) {
  return {
    queryKey: getReportsV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportsV4Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.reports.v4.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.v4.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.reports.v4.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reports.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportsV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports.v4.version.get({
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

export function getReportsV4ReportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.reports.v4>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/v4/{reportId}', toValue(params), keyArgs] as const
}

export function getReportsV4ReportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.reports.v4>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportsV4ReportIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reports
        .v4(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportsV4ReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.reports.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportsV4ReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reports.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportsV4ReportIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reports
          .v4(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRulesV4QueryKey(options?: Parameters<typeof client.rules.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules/v4', keyArgs] as const
}

export function getRulesV4QueryOptions(options?: Parameters<typeof client.rules.v4.get>[0]) {
  return {
    queryKey: getRulesV4QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules.v4.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRulesV4<
  TData = Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
          ReturnType<typeof getRulesV4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.v4.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRulesV4QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules.v4.get({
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

export function getPostRulesV4MutationKey() {
  return ['rules', '/rules/v4', 'POST'] as const
}

export function getPostRulesV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rules.v4.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rules.v4.post>[0]
      options?: Parameters<typeof client.rules.v4.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.v4.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesV4<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rules.v4.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rules.v4.post>[0]
            options?: Parameters<typeof client.rules.v4.post>[1]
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
  const mutationDefaults = getPostRulesV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRulesV4MutationKey() {
  return ['rules', '/rules/v4', 'DELETE'] as const
}

export function getDeleteRulesV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rules.v4.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.rules.v4.delete>[0]
      options: Parameters<typeof client.rules.v4.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.v4.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesV4<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rules.v4.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.rules.v4.delete>[0]
            options: Parameters<typeof client.rules.v4.delete>[1]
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
  const mutationDefaults = getDeleteRulesV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesV4HealthQueryKey() {
  return ['rules', '/rules/v4/health'] as const
}

export function getRulesV4HealthQueryOptions(
  options?: Parameters<typeof client.rules.v4.health.get>[0],
) {
  return {
    queryKey: getRulesV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRulesV4Health<
  TData = Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
          ReturnType<typeof getRulesV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRulesV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules.v4.health.get({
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

export function getRulesV4VersionQueryKey() {
  return ['rules', '/rules/v4/version'] as const
}

export function getRulesV4VersionQueryOptions(
  options?: Parameters<typeof client.rules.v4.version.get>[0],
) {
  return {
    queryKey: getRulesV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRulesV4Version<
  TData = Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
          ReturnType<typeof getRulesV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRulesV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules.v4.version.get({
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

export function getRulesV4RuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>,
) {
  return ['rules', '/rules/v4/{ruleId}', toValue(params)] as const
}

export function getRulesV4RuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.rules.v4>['get']>[0],
) {
  return {
    queryKey: computed(() => getRulesV4RuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.rules
        .v4(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRulesV4RuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRulesV4RuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRulesV4RuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.rules
          .v4(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutRulesV4RuleIdMutationKey() {
  return ['rules', '/rules/v4/{ruleId}', 'PUT'] as const
}

export function getPutRulesV4RuleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules.v4>['put']>[0]
      options?: Parameters<ReturnType<typeof client.rules.v4>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesV4RuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.v4(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRulesV4RuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.rules.v4>['put']>[0]
            options?: Parameters<ReturnType<typeof client.rules.v4>['put']>[1]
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
  const mutationDefaults = getPutRulesV4RuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRulesV4RuleIdMutationKey() {
  return ['rules', '/rules/v4/{ruleId}', 'DELETE'] as const
}

export function getDeleteRulesV4RuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesV4RuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.v4(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesV4RuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.rules.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[1]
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
  const mutationDefaults = getDeleteRulesV4RuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSensorsV3QueryKey(options?: Parameters<typeof client.sensors.v3.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sensors', '/sensors/v3', keyArgs] as const
}

export function getSensorsV3QueryOptions(options?: Parameters<typeof client.sensors.v3.get>[0]) {
  return {
    queryKey: getSensorsV3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sensors.v3.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSensorsV3<
  TData = Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
          ReturnType<typeof getSensorsV3QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sensors.v3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSensorsV3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sensors.v3.get({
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

export function getPostSensorsV3MutationKey() {
  return ['sensors', '/sensors/v3', 'POST'] as const
}

export function getPostSensorsV3MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sensors.v3.post>[0]
      options?: Parameters<typeof client.sensors.v3.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSensorsV3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sensors.v3.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSensorsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sensors.v3.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sensors.v3.post>[0]
            options?: Parameters<typeof client.sensors.v3.post>[1]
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
  const mutationDefaults = getPostSensorsV3MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSensorsV3MutationKey() {
  return ['sensors', '/sensors/v3', 'DELETE'] as const
}

export function getDeleteSensorsV3MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sensors.v3.delete>[0]
      options: Parameters<typeof client.sensors.v3.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSensorsV3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sensors.v3.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSensorsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sensors.v3.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sensors.v3.delete>[0]
            options: Parameters<typeof client.sensors.v3.delete>[1]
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
  const mutationDefaults = getDeleteSensorsV3MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSensorsV3HealthQueryKey() {
  return ['sensors', '/sensors/v3/health'] as const
}

export function getSensorsV3HealthQueryOptions(
  options?: Parameters<typeof client.sensors.v3.health.get>[0],
) {
  return {
    queryKey: getSensorsV3HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sensors.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSensorsV3Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.sensors.v3.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sensors.v3.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sensors.v3.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSensorsV3HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sensors.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSensorsV3HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sensors.v3.health.get({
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

export function getSensorsV3VersionQueryKey() {
  return ['sensors', '/sensors/v3/version'] as const
}

export function getSensorsV3VersionQueryOptions(
  options?: Parameters<typeof client.sensors.v3.version.get>[0],
) {
  return {
    queryKey: getSensorsV3VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sensors.v3.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSensorsV3Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.sensors.v3.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sensors.v3.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sensors.v3.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSensorsV3VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sensors.v3.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSensorsV3VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sensors.v3.version.get({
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

export function getSensorsV3SensorRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>,
) {
  return ['sensors', '/sensors/v3/{sensorRuleId}', toValue(params)] as const
}

export function getSensorsV3SensorRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>,
  options?: Parameters<ReturnType<typeof client.sensors.v3>['get']>[0],
) {
  return {
    queryKey: computed(() => getSensorsV3SensorRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sensors
        .v3(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSensorsV3SensorRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSensorsV3SensorRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sensors.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSensorsV3SensorRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sensors
          .v3(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSensorsV3SensorRuleIdMutationKey() {
  return ['sensors', '/sensors/v3/{sensorRuleId}', 'PUT'] as const
}

export function getPutSensorsV3SensorRuleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sensors.v3>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sensors.v3>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSensorsV3SensorRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sensors.v3(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSensorsV3SensorRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sensors.v3>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sensors.v3>['put']>[1]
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
  const mutationDefaults = getPutSensorsV3SensorRuleIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteSensorsV3SensorRuleIdMutationKey() {
  return ['sensors', '/sensors/v3/{sensorRuleId}', 'DELETE'] as const
}

export function getDeleteSensorsV3SensorRuleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSensorsV3SensorRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sensors.v3(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSensorsV3SensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sensors.v3>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[1]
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
  const mutationDefaults = getDeleteSensorsV3SensorRuleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostShadowsV2BatchMutationKey() {
  return ['shadows', '/shadows/v2/batch', 'POST'] as const
}

export function getPostShadowsV2BatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shadows.v2.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shadows.v2.batch.post>[0]
      options?: Parameters<typeof client.shadows.v2.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShadowsV2BatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shadows.v2.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShadowsV2Batch<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shadows.v2.batch.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shadows.v2.batch.post>[0]
            options?: Parameters<typeof client.shadows.v2.batch.post>[1]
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
  const mutationDefaults = getPostShadowsV2BatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShadowsV2HealthQueryKey() {
  return ['shadows', '/shadows/v2/health'] as const
}

export function getShadowsV2HealthQueryOptions(
  options?: Parameters<typeof client.shadows.v2.health.get>[0],
) {
  return {
    queryKey: getShadowsV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shadows.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShadowsV2Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.shadows.v2.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shadows.v2.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shadows.v2.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShadowsV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shadows.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShadowsV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shadows.v2.health.get({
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

export function getShadowsV2VersionQueryKey() {
  return ['shadows', '/shadows/v2/version'] as const
}

export function getShadowsV2VersionQueryOptions(
  options?: Parameters<typeof client.shadows.v2.version.get>[0],
) {
  return {
    queryKey: getShadowsV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shadows.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShadowsV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.shadows.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shadows.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shadows.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShadowsV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shadows.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShadowsV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shadows.v2.version.get({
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

export function getShadowsV2TrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
) {
  return ['shadows', '/shadows/v2/{trackingId}', toValue(params)] as const
}

export function getShadowsV2TrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.shadows.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getShadowsV2TrackingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shadows
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShadowsV2TrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShadowsV2TrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shadows.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShadowsV2TrackingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shadows
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutShadowsV2TrackingIdMutationKey() {
  return ['shadows', '/shadows/v2/{trackingId}', 'PUT'] as const
}

export function getPutShadowsV2TrackingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shadows.v2>['put']>[0]
      options: Parameters<ReturnType<typeof client.shadows.v2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutShadowsV2TrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shadows.v2(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutShadowsV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.shadows.v2>['put']>[0]
            options: Parameters<ReturnType<typeof client.shadows.v2>['put']>[1]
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
  const mutationDefaults = getPutShadowsV2TrackingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShadowsV2TrackingIdMutationKey() {
  return ['shadows', '/shadows/v2/{trackingId}', 'DELETE'] as const
}

export function getDeleteShadowsV2TrackingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShadowsV2TrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shadows.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShadowsV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[1]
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
  const mutationDefaults = getDeleteShadowsV2TrackingIdMutationOptions<TError, TOnMutateResult>(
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

export function getShadowsV2TrackingIdStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shadows.v2>>[0]>,
) {
  return ['shadows', '/shadows/v2/{trackingId}/{state}', toValue(params), toValue(params2)] as const
}

export function getShadowsV2TrackingIdStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shadows.v2>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>[0],
) {
  return {
    queryKey: computed(() => getShadowsV2TrackingIdStateQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shadows
        .v2(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShadowsV2TrackingIdState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shadows.v2>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShadowsV2TrackingIdStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShadowsV2TrackingIdStateQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shadows
          .v2(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShadowsV2TrackingIdStateSelectorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shadows.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>>[0]>,
) {
  return [
    'shadows',
    '/shadows/v2/{trackingId}/{state}/{selector}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getShadowsV2TrackingIdStateSelectorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shadows.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getShadowsV2TrackingIdStateSelectorQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shadows
        .v2(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShadowsV2TrackingIdStateSelector<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shadows.v2>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shadows.v2>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShadowsV2TrackingIdStateSelectorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getShadowsV2TrackingIdStateSelectorQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shadows
          .v2(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShadowsV4QueryKey(options?: Parameters<typeof client.shadows.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shadows', '/shadows/v4', keyArgs] as const
}

export function getShadowsV4QueryOptions(options?: Parameters<typeof client.shadows.v4.get>[0]) {
  return {
    queryKey: getShadowsV4QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shadows.v4.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShadowsV4<
  TData = Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v4.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
          ReturnType<typeof getShadowsV4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shadows.v4.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShadowsV4QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shadows.v4.get({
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

export function getPostShipmentReportsV4MutationKey() {
  return ['shipment-reports', '/shipment-reports/v4', 'POST'] as const
}

export function getPostShipmentReportsV4MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['shipment-reports']['v4']['post']>[0]
      options?: Parameters<(typeof client)['shipment-reports']['v4']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShipmentReportsV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['shipment-reports'].v4.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShipmentReportsV4<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['shipment-reports']['v4']['post']>[0]
            options?: Parameters<(typeof client)['shipment-reports']['v4']['post']>[1]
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
  const mutationDefaults = getPostShipmentReportsV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShipmentReportsV4HealthQueryKey() {
  return ['shipment-reports', '/shipment-reports/v4/health'] as const
}

export function getShipmentReportsV4HealthQueryOptions(
  options?: Parameters<(typeof client)['shipment-reports']['v4']['health']['get']>[0],
) {
  return {
    queryKey: getShipmentReportsV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipment-reports'].v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentReportsV4Health<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentReportsV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shipment-reports']['v4']['health']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShipmentReportsV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipment-reports'].v4.health.get({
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

export function getShipmentReportsV4VersionQueryKey() {
  return ['shipment-reports', '/shipment-reports/v4/version'] as const
}

export function getShipmentReportsV4VersionQueryOptions(
  options?: Parameters<(typeof client)['shipment-reports']['v4']['version']['get']>[0],
) {
  return {
    queryKey: getShipmentReportsV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipment-reports'].v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentReportsV4Version<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentReportsV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['shipment-reports']['v4']['version']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShipmentReportsV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipment-reports'].v4.version.get({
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

export function getShipmentReportsV4ShipmentReportIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
) {
  return [
    'shipment-reports',
    '/shipment-reports/v4/{shipmentReportId}/status',
    toValue(params),
  ] as const
}

export function getShipmentReportsV4ShipmentReportIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentReportsV4ShipmentReportIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipment-reports']
        .v4(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentReportsV4ShipmentReportIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentReportsV4ShipmentReportIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentReportsV4ShipmentReportIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipment-reports']
          .v4(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShipmentReportsV4ShipmentReportIdSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
) {
  return [
    'shipment-reports',
    '/shipment-reports/v4/{shipmentReportId}/summary',
    toValue(params),
  ] as const
}

export function getShipmentReportsV4ShipmentReportIdSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentReportsV4ShipmentReportIdSummaryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipment-reports']
        .v4(toValue(params))
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentReportsV4ShipmentReportIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentReportsV4ShipmentReportIdSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentReportsV4ShipmentReportIdSummaryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipment-reports']
          .v4(toValue(params))
          .summary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShipmentReportsV4ShipmentReportIdMetricQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>>[0]>,
) {
  return [
    'shipment-reports',
    '/shipment-reports/v4/{shipmentReportId}/{metric}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShipmentReportsV4ShipmentReportIdMetricQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentReportsV4ShipmentReportIdMetricQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['shipment-reports']
        .v4(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentReportsV4ShipmentReportIdMetric<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['shipment-reports']['v4']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentReportsV4ShipmentReportIdMetricQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentReportsV4ShipmentReportIdMetricQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['shipment-reports']
          .v4(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getShipmentsV4QueryKey(options?: Parameters<typeof client.shipments.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipments', '/shipments/v4', keyArgs] as const
}

export function getShipmentsV4QueryOptions(
  options?: Parameters<typeof client.shipments.v4.get>[0],
) {
  return {
    queryKey: getShipmentsV4QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments.v4.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4<
  TData = Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
          ReturnType<typeof getShipmentsV4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipments.v4.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShipmentsV4QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments.v4.get({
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

export function getPostShipmentsV4MutationKey() {
  return ['shipments', '/shipments/v4', 'POST'] as const
}

export function getPostShipmentsV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shipments.v4.post>[0]
      options?: Parameters<typeof client.shipments.v4.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShipmentsV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShipmentsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shipments.v4.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.shipments.v4.post>[0]
            options?: Parameters<typeof client.shipments.v4.post>[1]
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
  const mutationDefaults = getPostShipmentsV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShipmentsV4MutationKey() {
  return ['shipments', '/shipments/v4', 'DELETE'] as const
}

export function getDeleteShipmentsV4MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.shipments.v4.delete>[0]
      options: Parameters<typeof client.shipments.v4.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShipmentsV4MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShipmentsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.shipments.v4.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.shipments.v4.delete>[0]
            options: Parameters<typeof client.shipments.v4.delete>[1]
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
  const mutationDefaults = getDeleteShipmentsV4MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShipmentsV4HealthQueryKey() {
  return ['shipments', '/shipments/v4/health'] as const
}

export function getShipmentsV4HealthQueryOptions(
  options?: Parameters<typeof client.shipments.v4.health.get>[0],
) {
  return {
    queryKey: getShipmentsV4HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments.v4.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.shipments.v4.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipments.v4.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShipmentsV4HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments.v4.health.get({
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

export function getShipmentsV4PlansQueryKey(
  options?: Parameters<typeof client.shipments.v4.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipments', '/shipments/v4/plans', keyArgs] as const
}

export function getShipmentsV4PlansQueryOptions(
  options?: Parameters<typeof client.shipments.v4.plans.get>[0],
) {
  return {
    queryKey: getShipmentsV4PlansQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments.v4.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4Plans<
  TData = Extract<
    Awaited<ReturnType<typeof client.shipments.v4.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.plans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.plans.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4PlansQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipments.v4.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShipmentsV4PlansQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments.v4.plans.get({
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

export function getPostShipmentsV4PlansMutationKey() {
  return ['shipments', '/shipments/v4/plans', 'POST'] as const
}

export function getPostShipmentsV4PlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.shipments.v4.plans.post>[0]
      options?: Parameters<typeof client.shipments.v4.plans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostShipmentsV4PlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4.plans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostShipmentsV4Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.plans.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.shipments.v4.plans.post>[0]
            options?: Parameters<typeof client.shipments.v4.plans.post>[1]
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
  const mutationDefaults = getPostShipmentsV4PlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteShipmentsV4PlansMutationKey() {
  return ['shipments', '/shipments/v4/plans', 'DELETE'] as const
}

export function getDeleteShipmentsV4PlansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.shipments.v4.plans.delete>[0]
      options: Parameters<typeof client.shipments.v4.plans.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShipmentsV4PlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4.plans.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShipmentsV4Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.shipments.v4.plans.delete>[0]
            options: Parameters<typeof client.shipments.v4.plans.delete>[1]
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
  const mutationDefaults = getDeleteShipmentsV4PlansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShipmentsV4PlansShipmentPlanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
) {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}', toValue(params)] as const
}

export function getShipmentsV4PlansShipmentPlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentsV4PlansShipmentPlanIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments.v4
        .plans(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4PlansShipmentPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4PlansShipmentPlanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentsV4PlansShipmentPlanIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments.v4
          .plans(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteShipmentsV4PlansShipmentPlanIdMutationKey() {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}', 'DELETE'] as const
}

export function getDeleteShipmentsV4PlansShipmentPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShipmentsV4PlansShipmentPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4.plans(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShipmentsV4PlansShipmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[1]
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
  const mutationDefaults = getDeleteShipmentsV4PlansShipmentPlanIdMutationOptions<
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

export function getPatchShipmentsV4PlansShipmentPlanIdMutationKey() {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}', 'PATCH'] as const
}

export function getPatchShipmentsV4PlansShipmentPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchShipmentsV4PlansShipmentPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4.plans(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchShipmentsV4PlansShipmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[1]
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
  const mutationDefaults = getPatchShipmentsV4PlansShipmentPlanIdMutationOptions<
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

export function getShipmentsV4PlansShipmentPlanIdSegmentPlanIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4.plans>>[0]>,
) {
  return [
    'shipments',
    '/shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShipmentsV4PlansShipmentPlanIdSegmentPlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4.plans>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getShipmentsV4PlansShipmentPlanIdSegmentPlanIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments.v4
        .plans(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4PlansShipmentPlanIdSegmentPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4.plans>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4PlansShipmentPlanIdSegmentPlanIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getShipmentsV4PlansShipmentPlanIdSegmentPlanIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments.v4
          .plans(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchShipmentsV4PlansShipmentPlanIdSegmentPlanIdMutationKey() {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}', 'PATCH'] as const
}

export function getPatchShipmentsV4PlansShipmentPlanIdSegmentPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4.plans>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchShipmentsV4PlansShipmentPlanIdSegmentPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4
        .plans(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchShipmentsV4PlansShipmentPlanIdSegmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4.plans>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4.plans>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']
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
  const mutationDefaults = getPatchShipmentsV4PlansShipmentPlanIdSegmentPlanIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShipmentsV4VersionQueryKey() {
  return ['shipments', '/shipments/v4/version'] as const
}

export function getShipmentsV4VersionQueryOptions(
  options?: Parameters<typeof client.shipments.v4.version.get>[0],
) {
  return {
    queryKey: getShipmentsV4VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments.v4.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.shipments.v4.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.shipments.v4.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.shipments.v4.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getShipmentsV4VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments.v4.version.get({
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

export function getShipmentsV4ShipmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
) {
  return ['shipments', '/shipments/v4/{shipmentId}', toValue(params)] as const
}

export function getShipmentsV4ShipmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.shipments.v4>['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentsV4ShipmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments
        .v4(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4ShipmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4ShipmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipments.v4>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentsV4ShipmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments
          .v4(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteShipmentsV4ShipmentIdMutationKey() {
  return ['shipments', '/shipments/v4/{shipmentId}', 'DELETE'] as const
}

export function getDeleteShipmentsV4ShipmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteShipmentsV4ShipmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteShipmentsV4ShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[1]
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
  const mutationDefaults = getDeleteShipmentsV4ShipmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchShipmentsV4ShipmentIdMutationKey() {
  return ['shipments', '/shipments/v4/{shipmentId}', 'PATCH'] as const
}

export function getPatchShipmentsV4ShipmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchShipmentsV4ShipmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments.v4(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchShipmentsV4ShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[1]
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
  const mutationDefaults = getPatchShipmentsV4ShipmentIdMutationOptions<TError, TOnMutateResult>(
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

export function getShipmentsV4ShipmentIdSegmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4>>[0]>,
) {
  return [
    'shipments',
    '/shipments/v4/{shipmentId}/{segmentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getShipmentsV4ShipmentIdSegmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentsV4ShipmentIdSegmentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments
        .v4(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4ShipmentIdSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4ShipmentIdSegmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentsV4ShipmentIdSegmentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments
          .v4(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchShipmentsV4ShipmentIdSegmentIdMutationKey() {
  return ['shipments', '/shipments/v4/{shipmentId}/{segmentId}', 'PATCH'] as const
}

export function getPatchShipmentsV4ShipmentIdSegmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchShipmentsV4ShipmentIdSegmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.shipments
        .v4(toValue(params))(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchShipmentsV4ShipmentIdSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.shipments.v4>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[1]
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
  const mutationDefaults = getPatchShipmentsV4ShipmentIdSegmentIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getShipmentsV4TrackingIdSegmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.shipments.v4>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipments', '/shipments/v4/{trackingId}/segments', toValue(params), keyArgs] as const
}

export function getShipmentsV4TrackingIdSegmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: Parameters<ReturnType<typeof client.shipments.v4>['segments']['get']>[0],
) {
  return {
    queryKey: computed(() => getShipmentsV4TrackingIdSegmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.shipments
        .v4(toValue(params))
        .segments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useShipmentsV4TrackingIdSegments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.shipments.v4>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getShipmentsV4TrackingIdSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.shipments.v4>['segments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getShipmentsV4TrackingIdSegmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.shipments
          .v4(toValue(params))
          .segments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTracesV2HealthQueryKey() {
  return ['traces', '/traces/v2/health'] as const
}

export function getTracesV2HealthQueryOptions(
  options?: Parameters<typeof client.traces.v2.health.get>[0],
) {
  return {
    queryKey: getTracesV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.traces.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTracesV2Health<
  TData = Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.traces.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
          ReturnType<typeof getTracesV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.traces.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTracesV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.traces.v2.health.get({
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

export function getTracesV2VersionQueryKey() {
  return ['traces', '/traces/v2/version'] as const
}

export function getTracesV2VersionQueryOptions(
  options?: Parameters<typeof client.traces.v2.version.get>[0],
) {
  return {
    queryKey: getTracesV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.traces.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTracesV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.traces.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.traces.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.traces.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.traces.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTracesV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.traces.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTracesV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.traces.v2.version.get({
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

export function getTracesV2TrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.traces.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.traces.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traces', '/traces/v2/{trackingId}', toValue(params), keyArgs] as const
}

export function getTracesV2TrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.traces.v2>[0]>,
  options?: Parameters<ReturnType<typeof client.traces.v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getTracesV2TrackingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.traces
        .v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTracesV2TrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.traces.v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTracesV2TrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.traces.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTracesV2TrackingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.traces
          .v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteTracesV2TrackingIdMutationKey() {
  return ['traces', '/traces/v2/{trackingId}', 'DELETE'] as const
}

export function getDeleteTracesV2TrackingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.traces.v2>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTracesV2TrackingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.traces.v2(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTracesV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.traces.v2>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[1]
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
  const mutationDefaults = getDeleteTracesV2TrackingIdMutationOptions<TError, TOnMutateResult>(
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

export function getTransitionsV2DevicesTrackingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.transitions.v2.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.transitions.v2.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transitions', '/transitions/v2/devices/{trackingId}', toValue(params), keyArgs] as const
}

export function getTransitionsV2DevicesTrackingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.transitions.v2.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.transitions.v2.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getTransitionsV2DevicesTrackingIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transitions.v2
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTransitionsV2DevicesTrackingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.transitions.v2.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransitionsV2DevicesTrackingIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transitions.v2.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTransitionsV2DevicesTrackingIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transitions.v2
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTransitionsV2HealthQueryKey() {
  return ['transitions', '/transitions/v2/health'] as const
}

export function getTransitionsV2HealthQueryOptions(
  options?: Parameters<typeof client.transitions.v2.health.get>[0],
) {
  return {
    queryKey: getTransitionsV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transitions.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransitionsV2Health<
  TData = Extract<
    Awaited<ReturnType<typeof client.transitions.v2.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.transitions.v2.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.transitions.v2.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransitionsV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transitions.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransitionsV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transitions.v2.health.get({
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

export function getTransitionsV2VersionQueryKey() {
  return ['transitions', '/transitions/v2/version'] as const
}

export function getTransitionsV2VersionQueryOptions(
  options?: Parameters<typeof client.transitions.v2.version.get>[0],
) {
  return {
    queryKey: getTransitionsV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.transitions.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTransitionsV2Version<
  TData = Extract<
    Awaited<ReturnType<typeof client.transitions.v2.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.transitions.v2.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.transitions.v2.version.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTransitionsV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.transitions.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTransitionsV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.transitions.v2.version.get({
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

export function getUsersV2DevicesQueryKey(
  options?: Parameters<typeof client.users.v2.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/v2/devices', keyArgs] as const
}

export function getUsersV2DevicesQueryOptions(
  options?: Parameters<typeof client.users.v2.devices.get>[0],
) {
  return {
    queryKey: getUsersV2DevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.v2.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersV2Devices<
  TData = Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersV2DevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.v2.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersV2DevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.v2.devices.get({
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

export function getUsersV2HealthQueryKey() {
  return ['users', '/users/v2/health'] as const
}

export function getUsersV2HealthQueryOptions(
  options?: Parameters<typeof client.users.v2.health.get>[0],
) {
  return {
    queryKey: getUsersV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersV2Health<
  TData = Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.v2.health.get({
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

export function getPostUsersV2LoginMutationKey() {
  return ['users', '/users/v2/login', 'POST'] as const
}

export function getPostUsersV2LoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.v2.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.v2.login.post>[0]
      options?: Parameters<typeof client.users.v2.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersV2LoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.v2.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersV2Login<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.v2.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.v2.login.post>[0]
            options?: Parameters<typeof client.users.v2.login.post>[1]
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
  const mutationDefaults = getPostUsersV2LoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersV2RefreshMutationKey() {
  return ['users', '/users/v2/refresh', 'POST'] as const
}

export function getPostUsersV2RefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.v2.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.v2.refresh.post>[0]
      options?: Parameters<typeof client.users.v2.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersV2RefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.v2.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersV2Refresh<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.v2.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.v2.refresh.post>[0]
            options?: Parameters<typeof client.users.v2.refresh.post>[1]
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
  const mutationDefaults = getPostUsersV2RefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersV2TokenExchangeMutationKey() {
  return ['users', '/users/v2/tokenExchange', 'POST'] as const
}

export function getPostUsersV2TokenExchangeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.users.v2.tokenExchange.post>[0]
      options?: Parameters<typeof client.users.v2.tokenExchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersV2TokenExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.v2.tokenExchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersV2TokenExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.users.v2.tokenExchange.post>[0]
            options?: Parameters<typeof client.users.v2.tokenExchange.post>[1]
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
  const mutationDefaults = getPostUsersV2TokenExchangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersV2VersionQueryKey() {
  return ['users', '/users/v2/version'] as const
}

export function getUsersV2VersionQueryOptions(
  options?: Parameters<typeof client.users.v2.version.get>[0],
) {
  return {
    queryKey: getUsersV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersV2Version<
  TData = Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.v2.version.get({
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

export function getPostV2IndexMutationKey() {
  return ['v2', '/v2/', 'POST'] as const
}

export function getPostV2IndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.v2.post>[0]; options: Parameters<typeof client.v2.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostV2IndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.post>[0]
            options: Parameters<typeof client.v2.post>[1]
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
  const mutationDefaults = getPostV2IndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2HealthQueryKey() {
  return ['v2', '/v2/health'] as const
}

export function getV2HealthQueryOptions(options?: Parameters<typeof client.v2.health.get>[0]) {
  return {
    queryKey: getV2HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Health<
  TData = Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
          ReturnType<typeof getV2HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.health.get({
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

export function getV2TimestampQueryKey() {
  return ['v2', '/v2/timestamp'] as const
}

export function getV2TimestampQueryOptions(
  options?: Parameters<typeof client.v2.timestamp.get>[0],
) {
  return {
    queryKey: getV2TimestampQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.timestamp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Timestamp<
  TData = Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.timestamp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TimestampQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.timestamp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TimestampQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.timestamp.get({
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

export function getPostV2TokenMutationKey() {
  return ['v2', '/v2/token', 'POST'] as const
}

export function getPostV2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.token.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.token.post>[0]
      options: Parameters<typeof client.v2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.token.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.token.post>[0]
            options: Parameters<typeof client.v2.token.post>[1]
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
  const mutationDefaults = getPostV2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VersionQueryKey() {
  return ['v2', '/v2/version'] as const
}

export function getV2VersionQueryOptions(options?: Parameters<typeof client.v2.version.get>[0]) {
  return {
    queryKey: getV2VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Version<
  TData = Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
          ReturnType<typeof getV2VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.version.get({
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

export function getPostV3IndexMutationKey() {
  return ['v3', '/v3/', 'POST'] as const
}

export function getPostV3IndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.v3.post>[0]; options: Parameters<typeof client.v3.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostV3IndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Index<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.post>[0]
            options: Parameters<typeof client.v3.post>[1]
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
  const mutationDefaults = getPostV3IndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3BatchMutationKey() {
  return ['v3', '/v3/batch', 'POST'] as const
}

export function getPostV3BatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.batch.post>[0]
      options: Parameters<typeof client.v3.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3BatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Batch<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.batch.post>[0]
            options: Parameters<typeof client.v3.batch.post>[1]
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
  const mutationDefaults = getPostV3BatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3HealthQueryKey() {
  return ['v3', '/v3/health'] as const
}

export function getV3HealthQueryOptions(options?: Parameters<typeof client.v3.health.get>[0]) {
  return {
    queryKey: getV3HealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Health<
  TData = Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
          ReturnType<typeof getV3HealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3HealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.health.get({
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

export function getV3VersionQueryKey() {
  return ['v3', '/v3/version'] as const
}

export function getV3VersionQueryOptions(options?: Parameters<typeof client.v3.version.get>[0]) {
  return {
    queryKey: getV3VersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Version<
  TData = Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
          ReturnType<typeof getV3VersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3VersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.version.get({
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
