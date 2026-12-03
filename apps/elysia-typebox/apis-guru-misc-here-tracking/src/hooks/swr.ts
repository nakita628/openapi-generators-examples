import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAliasesV2Key(options?: Parameters<typeof client.aliases.v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases/v2', keyArgs] as const
}

export function useGetAliasesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAliasesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.aliases.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAliasesV2HealthKey() {
  return ['aliases', '/aliases/v2/health'] as const
}

export function useGetAliasesV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAliasesV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.aliases.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAliasesV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAliasesV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.aliases.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAliasesV2TrackingIdKey() {
  return ['aliases', '/aliases/v2/trackingId'] as const
}

export function useGetAliasesV2TrackingId<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.trackingId.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2TrackingIdKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.trackingId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAliasesV2TrackingId<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.trackingId.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2TrackingIdKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.aliases.v2.trackingId.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.trackingId.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAliasesV2VersionKey() {
  return ['aliases', '/aliases/v2/version'] as const
}

export function useGetAliasesV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAliasesV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.aliases.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAliasesV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.aliases.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.aliases.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAliasesV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.aliases.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAliasesV2TrackingIdKey(
  params: Parameters<typeof client.aliases.v2>[0],
  options?: Parameters<ReturnType<typeof client.aliases.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases/v2/{trackingId}', params, keyArgs] as const
}

export function useGetAliasesV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.aliases.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2TrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAliasesV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.aliases.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2TrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAliasesV2TrackingIdKey() {
  return ['aliases', '/aliases/v2/{trackingId}', 'DELETE'] as const
}

export function useDeleteAliasesV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[0]
        options: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAliasesV2TrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[0]
        options: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[0]
            options: Parameters<ReturnType<typeof client.aliases.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.aliases.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAliasesV2TrackingIdBatchKey() {
  return ['aliases', '/aliases/v2/{trackingId}/batch', 'PUT'] as const
}

export function usePutAliasesV2TrackingIdBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[0]
        options?: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAliasesV2TrackingIdBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.aliases.v2>['batch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[0]
        options?: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[0]
            options?: Parameters<ReturnType<typeof client.aliases.v2>['batch']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.aliases.v2(params).batch.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAliasesV2TrackingIdTypeKey(
  params: Parameters<typeof client.aliases.v2>[0],
  params2: Parameters<ReturnType<typeof client.aliases.v2>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases/v2/{trackingId}/{type}', params, params2, keyArgs] as const
}

export function useGetAliasesV2TrackingIdType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  params2: Parameters<ReturnType<typeof client.aliases.v2>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2TrackingIdTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAliasesV2TrackingIdType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  params2: Parameters<ReturnType<typeof client.aliases.v2>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAliasesV2TrackingIdTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.aliases.v2(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAliasesV2TrackingIdTypeKey() {
  return ['aliases', '/aliases/v2/{trackingId}/{type}', 'DELETE'] as const
}

export function useDeleteAliasesV2TrackingIdType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  params2: Parameters<ReturnType<typeof client.aliases.v2>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAliasesV2TrackingIdTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.aliases
          .v2(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAliasesV2TrackingIdTypeExternalIdKey() {
  return ['aliases', '/aliases/v2/{trackingId}/{type}/{externalId}', 'PUT'] as const
}

export function usePutAliasesV2TrackingIdTypeExternalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  params2: Parameters<ReturnType<typeof client.aliases.v2>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAliasesV2TrackingIdTypeExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.aliases
          .v2(params)(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAliasesV2TrackingIdTypeExternalIdKey() {
  return ['aliases', '/aliases/v2/{trackingId}/{type}/{externalId}', 'DELETE'] as const
}

export function useDeleteAliasesV2TrackingIdTypeExternalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.aliases.v2>[0],
  params2: Parameters<ReturnType<typeof client.aliases.v2>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.aliases.v2>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAliasesV2TrackingIdTypeExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.aliases.v2>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.aliases
          .v2(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssociationsV3DevicesBatchUpdateKey() {
  return ['associations', '/associations/v3/devices/batchUpdate', 'PUT'] as const
}

export function usePutAssociationsV3DevicesBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[0]
      options?: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssociationsV3DevicesBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.associations.v3.devices.batchUpdate.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[0]
        options?: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[0]
            options?: Parameters<typeof client.associations.v3.devices.batchUpdate.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.associations.v3.devices.batchUpdate.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssociationsV3DevicesTrackingIdBatchCreateKey() {
  return ['associations', '/associations/v3/devices/{trackingId}/batchCreate', 'POST'] as const
}

export function usePostAssociationsV3DevicesTrackingIdBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssociationsV3DevicesTrackingIdBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchCreate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations.v3
          .devices(params)
          .batchCreate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssociationsV3DevicesTrackingIdBatchDeleteKey() {
  return ['associations', '/associations/v3/devices/{trackingId}/batchDelete', 'POST'] as const
}

export function usePostAssociationsV3DevicesTrackingIdBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssociationsV3DevicesTrackingIdBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.associations.v3.devices>['batchDelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations.v3
          .devices(params)
          .batchDelete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssociationsV3GeofencesGeofenceIdKey(
  params: Parameters<typeof client.associations.v3.geofences>[0],
  options?: Parameters<ReturnType<typeof client.associations.v3.geofences>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/geofences/{geofenceId}', params, keyArgs] as const
}

export function useGetAssociationsV3GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.geofences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3.geofences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3GeofencesGeofenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.geofences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.geofences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3.geofences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3GeofencesGeofenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.geofences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationsV3HealthKey() {
  return ['associations', '/associations/v3/health'] as const
}

export function useGetAssociationsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.associations.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.associations.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.associations.v3.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.associations.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.associations.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.associations.v3.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationsV3RulesRuleIdKey(
  params: Parameters<typeof client.associations.v3.rules>[0],
  options?: Parameters<ReturnType<typeof client.associations.v3.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/rules/{ruleId}', params, keyArgs] as const
}

export function useGetAssociationsV3RulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3RulesRuleIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3RulesRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.rules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3.rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3RulesRuleIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.rules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationsV3SensorsSensorRuleIdKey(
  params: Parameters<typeof client.associations.v3.sensors>[0],
  options?: Parameters<ReturnType<typeof client.associations.v3.sensors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/sensors/{sensorRuleId}', params, keyArgs] as const
}

export function useGetAssociationsV3SensorsSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.sensors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3.sensors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3SensorsSensorRuleIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.sensors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3SensorsSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3.sensors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3.sensors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3SensorsSensorRuleIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3.sensors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.sensors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationsV3VersionKey() {
  return ['associations', '/associations/v3/version'] as const
}

export function useGetAssociationsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.associations.v3.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.associations.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.associations.v3.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.associations.v3.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.associations.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.associations.v3.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssociationsV3TrackingIdGeofencesKey(
  params: Parameters<typeof client.associations.v3>[0],
  options?: Parameters<ReturnType<typeof client.associations.v3>['geofences']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/{trackingId}/geofences', params, keyArgs] as const
}

export function useGetAssociationsV3TrackingIdGeofences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3>['geofences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3TrackingIdGeofencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3(params).geofences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3TrackingIdGeofences<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3>['geofences']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3TrackingIdGeofencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['geofences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3(params).geofences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAssociationsV3TrackingIdGeofencesGeofenceIdKey() {
  return ['associations', '/associations/v3/{trackingId}/geofences/{geofenceId}', 'PUT'] as const
}

export function usePutAssociationsV3TrackingIdGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  params2: Parameters<ReturnType<typeof client.associations.v3>['geofences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssociationsV3TrackingIdGeofencesGeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations
          .v3(params)
          .geofences(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAssociationsV3TrackingIdGeofencesGeofenceIdKey() {
  return ['associations', '/associations/v3/{trackingId}/geofences/{geofenceId}', 'DELETE'] as const
}

export function useDeleteAssociationsV3TrackingIdGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  params2: Parameters<ReturnType<typeof client.associations.v3>['geofences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssociationsV3TrackingIdGeofencesGeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['geofences']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations
          .v3(params)
          .geofences(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssociationsV3TrackingIdRulesKey(
  params: Parameters<typeof client.associations.v3>[0],
  options?: Parameters<ReturnType<typeof client.associations.v3>['rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/{trackingId}/rules', params, keyArgs] as const
}

export function useGetAssociationsV3TrackingIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3>['rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3TrackingIdRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3(params).rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3TrackingIdRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3>['rules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3TrackingIdRulesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['rules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3(params).rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAssociationsV3TrackingIdRulesRuleIdKey() {
  return ['associations', '/associations/v3/{trackingId}/rules/{ruleId}', 'PUT'] as const
}

export function usePutAssociationsV3TrackingIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  params2: Parameters<ReturnType<typeof client.associations.v3>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssociationsV3TrackingIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations
          .v3(params)
          .rules(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAssociationsV3TrackingIdRulesRuleIdKey() {
  return ['associations', '/associations/v3/{trackingId}/rules/{ruleId}', 'DELETE'] as const
}

export function useDeleteAssociationsV3TrackingIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  params2: Parameters<ReturnType<typeof client.associations.v3>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssociationsV3TrackingIdRulesRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations
          .v3(params)
          .rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssociationsV3TrackingIdSensorsKey(
  params: Parameters<typeof client.associations.v3>[0],
  options?: Parameters<ReturnType<typeof client.associations.v3>['sensors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations', '/associations/v3/{trackingId}/sensors', params, keyArgs] as const
}

export function useGetAssociationsV3TrackingIdSensors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3>['sensors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3TrackingIdSensorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3(params).sensors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssociationsV3TrackingIdSensors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.associations.v3>['sensors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssociationsV3TrackingIdSensorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.associations.v3>['sensors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.associations.v3(params).sensors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAssociationsV3TrackingIdSensorsSensorRuleIdKey() {
  return ['associations', '/associations/v3/{trackingId}/sensors/{sensorRuleId}', 'PUT'] as const
}

export function usePutAssociationsV3TrackingIdSensorsSensorRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  params2: Parameters<ReturnType<typeof client.associations.v3>['sensors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssociationsV3TrackingIdSensorsSensorRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations
          .v3(params)
          .sensors(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAssociationsV3TrackingIdSensorsSensorRuleIdKey() {
  return ['associations', '/associations/v3/{trackingId}/sensors/{sensorRuleId}', 'DELETE'] as const
}

export function useDeleteAssociationsV3TrackingIdSensorsSensorRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.associations.v3>[0],
  params2: Parameters<ReturnType<typeof client.associations.v3>['sensors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssociationsV3TrackingIdSensorsSensorRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.associations.v3>['sensors']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.associations
          .v3(params)
          .sensors(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBulkjobsV4DeviceUploadsKey(
  options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads', keyArgs] as const
}

export function useGetBulkjobsV4DeviceUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkjobsV4DeviceUploadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4.deviceUploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkjobsV4DeviceUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkjobsV4DeviceUploadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4.deviceUploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBulkjobsV4DeviceUploadsKey() {
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads', 'POST'] as const
}

export function usePostBulkjobsV4DeviceUploads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[0]
      options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBulkjobsV4DeviceUploadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.bulkjobs.v4.deviceUploads.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[0]
        options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[0]
            options?: Parameters<typeof client.bulkjobs.v4.deviceUploads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bulkjobs.v4.deviceUploads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBulkjobsV4DeviceUploadsJobIdKey() {
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads/{jobId}', 'PATCH'] as const
}

export function usePatchBulkjobsV4DeviceUploadsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBulkjobsV4DeviceUploadsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBulkjobsV4DeviceUploadsJobIdResultsKey(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
  options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads/{jobId}/results', params, keyArgs] as const
}

export function useGetBulkjobsV4DeviceUploadsJobIdResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkjobsV4DeviceUploadsJobIdResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(params)
          .results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkjobsV4DeviceUploadsJobIdResults<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkjobsV4DeviceUploadsJobIdResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(params)
          .results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBulkjobsV4DeviceUploadsJobIdStatusKey(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
) {
  return ['bulkjobs', '/bulkjobs/v4/deviceUploads/{jobId}/status', params] as const
}

export function useGetBulkjobsV4DeviceUploadsJobIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkjobsV4DeviceUploadsJobIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkjobsV4DeviceUploadsJobIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.bulkjobs.v4.deviceUploads>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBulkjobsV4DeviceUploadsJobIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bulkjobs.v4.deviceUploads>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4
          .deviceUploads(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBulkjobsV4HealthKey() {
  return ['bulkjobs', '/bulkjobs/v4/health'] as const
}

export function useGetBulkjobsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulkjobs.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBulkjobsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkjobsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulkjobs.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBulkjobsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBulkjobsV4VersionKey() {
  return ['bulkjobs', '/bulkjobs/v4/version'] as const
}

export function useGetBulkjobsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulkjobs.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBulkjobsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBulkjobsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bulkjobs.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBulkjobsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bulkjobs.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bulkjobs.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostC2cV4CallbackKey() {
  return ['c2c', '/c2c/v4/callback', 'POST'] as const
}

export function usePostC2cV4Callback<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.c2c.v4.callback.post>[0]
      options: Parameters<typeof client.c2c.v4.callback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostC2cV4CallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.callback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.c2c.v4.callback.post>[0]
        options: Parameters<typeof client.c2c.v4.callback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.c2c.v4.callback.post>[0]
            options: Parameters<typeof client.c2c.v4.callback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4.callback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetC2cV4ConnectorsKey(
  options?: Parameters<typeof client.c2c.v4.connectors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/connectors', keyArgs] as const
}

export function useGetC2cV4Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostC2cV4ConnectorsKey() {
  return ['c2c', '/c2c/v4/connectors', 'POST'] as const
}

export function usePostC2cV4Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.c2c.v4.connectors.post>[0]
      options?: Parameters<typeof client.c2c.v4.connectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostC2cV4ConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.connectors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.c2c.v4.connectors.post>[0]
        options?: Parameters<typeof client.c2c.v4.connectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.c2c.v4.connectors.post>[0]
            options?: Parameters<typeof client.c2c.v4.connectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4.connectors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetC2cV4ConnectorsExtDevicesExternalDeviceIdKey(
  params: Parameters<(typeof client.c2c.v4.connectors)['ext-devices']>[0],
  options?: Parameters<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/connectors/ext-devices/{externalDeviceId}', params, keyArgs] as const
}

export function useGetC2cV4ConnectorsExtDevicesExternalDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.c2c.v4.connectors)['ext-devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsExtDevicesExternalDeviceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.c2c.v4.connectors['ext-devices'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4ConnectorsExtDevicesExternalDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.c2c.v4.connectors)['ext-devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsExtDevicesExternalDeviceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.c2c.v4.connectors)['ext-devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.c2c.v4.connectors['ext-devices'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetC2cV4ConnectorsConnectorIdKey(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
) {
  return ['c2c', '/c2c/v4/connectors/{connectorId}', params] as const
}

export function useGetC2cV4ConnectorsConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsConnectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.connectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4ConnectorsConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsConnectorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.connectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutC2cV4ConnectorsConnectorIdKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}', 'PUT'] as const
}

export function usePutC2cV4ConnectorsConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutC2cV4ConnectorsConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[0]
            options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4.connectors(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteC2cV4ConnectorsConnectorIdKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}', 'DELETE'] as const
}

export function useDeleteC2cV4ConnectorsConnectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteC2cV4ConnectorsConnectorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4.connectors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetC2cV4ConnectorsConnectorIdExtDevicesKey(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/connectors/{connectorId}/ext-devices', params, keyArgs] as const
}

export function useGetC2cV4ConnectorsConnectorIdExtDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsConnectorIdExtDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4
          .connectors(params)
          ['ext-devices'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4ConnectorsConnectorIdExtDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4ConnectorsConnectorIdExtDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4
          .connectors(params)
          ['ext-devices'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostC2cV4ConnectorsConnectorIdExtDevicesKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}/ext-devices', 'POST'] as const
}

export function usePostC2cV4ConnectorsConnectorIdExtDevices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostC2cV4ConnectorsConnectorIdExtDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.c2c.v4.connectors>['ext-devices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4
          .connectors(params)
          ['ext-devices'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteC2cV4ConnectorsConnectorIdExtDevicesBatchKey() {
  return ['c2c', '/c2c/v4/connectors/{connectorId}/ext-devices-batch', 'DELETE'] as const
}

export function useDeleteC2cV4ConnectorsConnectorIdExtDevicesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteC2cV4ConnectorsConnectorIdExtDevicesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.c2c.v4.connectors>['ext-devices-batch']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4
          .connectors(params)
          ['ext-devices-batch'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdKey() {
  return [
    'c2c',
    '/c2c/v4/connectors/{connectorId}/ext-devices/{externalDeviceId}',
    'DELETE',
  ] as const
}

export function useDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.connectors>[0],
  params2: Parameters<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.c2c.v4.connectors>['ext-devices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4
          .connectors(params)
          ['ext-devices'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetC2cV4DriversKey(options?: Parameters<typeof client.c2c.v4.drivers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['c2c', '/c2c/v4/drivers', keyArgs] as const
}

export function useGetC2cV4Drivers<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.drivers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4DriversKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.drivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4Drivers<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.drivers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetC2cV4DriversKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.drivers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.drivers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostC2cV4DriversDriverIdVerifyKey() {
  return ['c2c', '/c2c/v4/drivers/{driverId}/verify', 'POST'] as const
}

export function usePostC2cV4DriversDriverIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c2c.v4.drivers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostC2cV4DriversDriverIdVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.c2c.v4.drivers>['verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.c2c.v4
          .drivers(params)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetC2cV4HealthKey() {
  return ['c2c', '/c2c/v4/health'] as const
}

export function useGetC2cV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetC2cV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetC2cV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetC2cV4VersionKey() {
  return ['c2c', '/c2c/v4/version'] as const
}

export function useGetC2cV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetC2cV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetC2cV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.c2c.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.c2c.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetC2cV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.c2c.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c2c.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeviceAssociationsV2HealthKey() {
  return ['device-associations', '/device-associations/v2/health'] as const
}

export function useGetDeviceAssociationsV2Health<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['device-associations']['v2']['health']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceAssociationsV2HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-associations'].v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceAssociationsV2Health<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['device-associations']['v2']['health']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceAssociationsV2HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['device-associations']['v2']['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-associations'].v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeviceAssociationsV2VersionKey() {
  return ['device-associations', '/device-associations/v2/version'] as const
}

export function useGetDeviceAssociationsV2Version<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['device-associations']['v2']['version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceAssociationsV2VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-associations'].v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceAssociationsV2Version<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['device-associations']['v2']['version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceAssociationsV2VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['device-associations']['v2']['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-associations'].v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDeviceAssociationsV2TrackingIdGeofencesKey(
  params: Parameters<(typeof client)['device-associations']['v2']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'device-associations',
    '/device-associations/v2/{trackingId}/geofences',
    params,
    keyArgs,
  ] as const
}

export function useGetDeviceAssociationsV2TrackingIdGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-associations']['v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceAssociationsV2TrackingIdGeofencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-associations']
          .v2(params)
          .geofences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceAssociationsV2TrackingIdGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-associations']['v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceAssociationsV2TrackingIdGeofencesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['device-associations']['v2']>['geofences']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-associations']
          .v2(params)
          .geofences.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsV3Key(options?: Parameters<typeof client.events.v3.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3', keyArgs] as const
}

export function useGetEventsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.v3.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsV3HealthKey() {
  return ['events', '/events/v3/health'] as const
}

export function useGetEventsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsV3StatusesKey(
  options?: Parameters<typeof client.events.v3.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3/statuses', keyArgs] as const
}

export function useGetEventsV3Statuses<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.statuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.statuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3StatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.v3.statuses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsV3Statuses<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.statuses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.statuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3StatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.v3.statuses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsV3StatusesDeviceCountsKey(
  options?: Parameters<typeof client.events.v3.statuses.deviceCounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3/statuses/deviceCounts', keyArgs] as const
}

export function useGetEventsV3StatusesDeviceCounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.statuses.deviceCounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3StatusesDeviceCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.statuses.deviceCounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsV3StatusesDeviceCounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.statuses.deviceCounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3StatusesDeviceCountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.events.v3.statuses.deviceCounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.statuses.deviceCounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsV3VersionKey() {
  return ['events', '/events/v3/version'] as const
}

export function useGetEventsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsV3VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.events.v3.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.events.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.events.v3.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.events.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEventsV3VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.events.v3.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventsV3TrackingIdKey(
  params: Parameters<typeof client.events.v3>[0],
  options?: Parameters<ReturnType<typeof client.events.v3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/v3/{trackingId}', params, keyArgs] as const
}

export function useGetEventsV3TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3TrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventsV3TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.events.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventsV3TrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.events.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.events.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeofenceAssociationsV2HealthKey() {
  return ['geofence-associations', '/geofence-associations/v2/health'] as const
}

export function useGetGeofenceAssociationsV2Health<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['geofence-associations']['v2']['health']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofenceAssociationsV2HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['geofence-associations'].v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofenceAssociationsV2Health<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['geofence-associations']['v2']['health']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofenceAssociationsV2HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['geofence-associations'].v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeofenceAssociationsV2VersionKey() {
  return ['geofence-associations', '/geofence-associations/v2/version'] as const
}

export function useGetGeofenceAssociationsV2Version<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['geofence-associations']['v2']['version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofenceAssociationsV2VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['geofence-associations'].v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofenceAssociationsV2Version<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['geofence-associations']['v2']['version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofenceAssociationsV2VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['geofence-associations']['v2']['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['geofence-associations'].v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeofenceAssociationsV2GeofenceIdDevicesKey(
  params: Parameters<(typeof client)['geofence-associations']['v2']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'geofence-associations',
    '/geofence-associations/v2/{geofenceId}/devices',
    params,
    keyArgs,
  ] as const
}

export function useGetGeofenceAssociationsV2GeofenceIdDevices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['geofence-associations']['v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofenceAssociationsV2GeofenceIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['geofence-associations']
          .v2(params)
          .devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofenceAssociationsV2GeofenceIdDevices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['geofence-associations']['v2']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofenceAssociationsV2GeofenceIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>['devices']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['geofence-associations']
          .v2(params)
          .devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGeofenceAssociationsV2GeofenceIdTrackingIdKey() {
  return [
    'geofence-associations',
    '/geofence-associations/v2/{geofenceId}/{trackingId}',
    'PUT',
  ] as const
}

export function usePutGeofenceAssociationsV2GeofenceIdTrackingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['geofence-associations']['v2']>[0],
  params2: Parameters<ReturnType<(typeof client)['geofence-associations']['v2']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGeofenceAssociationsV2GeofenceIdTrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['geofence-associations']
          .v2(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGeofenceAssociationsV2GeofenceIdTrackingIdKey() {
  return [
    'geofence-associations',
    '/geofence-associations/v2/{geofenceId}/{trackingId}',
    'DELETE',
  ] as const
}

export function useDeleteGeofenceAssociationsV2GeofenceIdTrackingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['geofence-associations']['v2']>[0],
  params2: Parameters<ReturnType<(typeof client)['geofence-associations']['v2']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGeofenceAssociationsV2GeofenceIdTrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['geofence-associations']['v2']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['geofence-associations']
          .v2(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGeofencesV2Key(options?: Parameters<typeof client.geofences.v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geofences', '/geofences/v2', keyArgs] as const
}

export function useGetGeofencesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.geofences.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencesV2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofencesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.geofences.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencesV2Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGeofencesV2Key() {
  return ['geofences', '/geofences/v2', 'POST'] as const
}

export function usePostGeofencesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.geofences.v2.post>[0]
      options?: Parameters<typeof client.geofences.v2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencesV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.geofences.v2.post>[0]
        options?: Parameters<typeof client.geofences.v2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.geofences.v2.post>[0]
            options?: Parameters<typeof client.geofences.v2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofences.v2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGeofencesV2Key() {
  return ['geofences', '/geofences/v2', 'DELETE'] as const
}

export function useDeleteGeofencesV2<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.geofences.v2.delete>[0]
      options: Parameters<typeof client.geofences.v2.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGeofencesV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.geofences.v2.delete>[0]
        options: Parameters<typeof client.geofences.v2.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.geofences.v2.delete>[0]
            options: Parameters<typeof client.geofences.v2.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofences.v2.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGeofencesV2HealthKey() {
  return ['geofences', '/geofences/v2/health'] as const
}

export function useGetGeofencesV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.geofences.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGeofencesV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofencesV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.geofences.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGeofencesV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGeofencesV2TrainingTestKey() {
  return ['geofences', '/geofences/v2/trainingTest', 'POST'] as const
}

export function usePostGeofencesV2TrainingTest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.geofences.v2.trainingTest.post>[0]
      options?: Parameters<typeof client.geofences.v2.trainingTest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencesV2TrainingTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.geofences.v2.trainingTest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.geofences.v2.trainingTest.post>[0]
        options?: Parameters<typeof client.geofences.v2.trainingTest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.geofences.v2.trainingTest.post>[0]
            options?: Parameters<typeof client.geofences.v2.trainingTest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofences.v2.trainingTest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGeofencesV2VersionKey() {
  return ['geofences', '/geofences/v2/version'] as const
}

export function useGetGeofencesV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.geofences.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGeofencesV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofencesV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.geofences.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.geofences.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.geofences.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGeofencesV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.geofences.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGeofencesV2GeofenceIdKey(
  params: Parameters<typeof client.geofences.v2>[0],
  options?: Parameters<ReturnType<typeof client.geofences.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['geofences', '/geofences/v2/{geofenceId}', params, keyArgs] as const
}

export function useGetGeofencesV2GeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofences.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.geofences.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencesV2GeofenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofencesV2GeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofences.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.geofences.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencesV2GeofenceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofences.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGeofencesV2GeofenceIdKey() {
  return ['geofences', '/geofences/v2/{geofenceId}', 'PUT'] as const
}

export function usePutGeofencesV2GeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofences.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.geofences.v2>['put']>[0]
        options?: Parameters<ReturnType<typeof client.geofences.v2>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGeofencesV2GeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.geofences.v2>['put']>[0]
        options?: Parameters<ReturnType<typeof client.geofences.v2>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.geofences.v2>['put']>[0]
            options?: Parameters<ReturnType<typeof client.geofences.v2>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofences.v2(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGeofencesV2GeofenceIdKey() {
  return ['geofences', '/geofences/v2/{geofenceId}', 'DELETE'] as const
}

export function useDeleteGeofencesV2GeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofences.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGeofencesV2GeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.geofences.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofences.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeofencesV2GeofenceIdPoiTrainingKey() {
  return ['geofences', '/geofences/v2/{geofenceId}/poiTraining', 'POST'] as const
}

export function usePostGeofencesV2GeofenceIdPoiTraining<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofences.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[0]
        options?: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencesV2GeofenceIdPoiTrainingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[0]
        options?: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[0]
            options?: Parameters<ReturnType<typeof client.geofences.v2>['poiTraining']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofences
          .v2(params)
          .poiTraining.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLabelsV4HealthKey() {
  return ['labels', '/labels/v4/health'] as const
}

export function useGetLabelsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLabelsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLabelsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.labels.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLabelsV4VersionKey() {
  return ['labels', '/labels/v4/version'] as const
}

export function useGetLabelsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLabelsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.labels.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.labels.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.labels.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.labels.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLabelsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.labels.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLabelsV4ResourceTypeKey(
  params: Parameters<typeof client.labels.v4>[0],
  options?: Parameters<ReturnType<typeof client.labels.v4>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/v4/{resourceType}', params, keyArgs] as const
}

export function useGetLabelsV4ResourceType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsV4ResourceType<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.labels.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLabelsV4ResourceTypeKeysKey(params: Parameters<typeof client.labels.v4>[0]) {
  return ['labels', '/labels/v4/{resourceType}/keys', params] as const
}

export function useGetLabelsV4ResourceTypeKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels.v4>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsV4ResourceTypeKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.labels.v4>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.labels.v4>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4(params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLabelsV4ResourceTypeKeysKeyValuesKey(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>['keys']>[0],
) {
  return ['labels', '/labels/v4/{resourceType}/keys/{key}/values', params, params2] as const
}

export function useGetLabelsV4ResourceTypeKeysKeyValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeKeysKeyValuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels
          .v4(params)
          .keys(params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsV4ResourceTypeKeysKeyValues<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeKeysKeyValuesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.labels.v4>['keys']>['values']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels
          .v4(params)
          .keys(params2)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLabelsV4ResourceTypeResourceIdKey(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['labels', '/labels/v4/{resourceType}/{resourceId}', params, params2, keyArgs] as const
}

export function useGetLabelsV4ResourceTypeResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeResourceIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLabelsV4ResourceTypeResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLabelsV4ResourceTypeResourceIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.labels.v4(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLabelsV4ResourceTypeResourceIdKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}', 'DELETE'] as const
}

export function useDeleteLabelsV4ResourceTypeResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLabelsV4ResourceTypeResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels
          .v4(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLabelsV4ResourceTypeResourceIdBatchKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/batch', 'PUT'] as const
}

export function usePutLabelsV4ResourceTypeResourceIdBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLabelsV4ResourceTypeResourceIdBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>['batch']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.labels
          .v4(params)(params2)
          .batch.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLabelsV4ResourceTypeResourceIdKeyKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/{key}', 'DELETE'] as const
}

export function useDeleteLabelsV4ResourceTypeResourceIdKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLabelsV4ResourceTypeResourceIdKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.labels
          .v4(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLabelsV4ResourceTypeResourceIdKeyValueKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/{key}/{value}', 'PUT'] as const
}

export function usePutLabelsV4ResourceTypeResourceIdKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLabelsV4ResourceTypeResourceIdKeyValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.labels
          .v4(params)(params2)(params3)(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLabelsV4ResourceTypeResourceIdKeyValueKey() {
  return ['labels', '/labels/v4/{resourceType}/{resourceId}/{key}/{value}', 'DELETE'] as const
}

export function useDeleteLabelsV4ResourceTypeResourceIdKeyValue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.labels.v4>[0],
  params2: Parameters<ReturnType<typeof client.labels.v4>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.labels.v4>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLabelsV4ResourceTypeResourceIdKeyValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.labels.v4>>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.labels
          .v4(params)(params2)(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLargedataV4Key() {
  return ['largedata', '/largedata/v4', 'POST'] as const
}

export function usePostLargedataV4<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.largedata.v4.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.largedata.v4.post>[0]
      options?: Parameters<typeof client.largedata.v4.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLargedataV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.largedata.v4.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.largedata.v4.post>[0]
        options?: Parameters<typeof client.largedata.v4.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.largedata.v4.post>[0]
            options?: Parameters<typeof client.largedata.v4.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.largedata.v4.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLargedataV4DevicesTrackingIdMetadataKey(
  params: Parameters<typeof client.largedata.v4.devices>[0],
  options?: Parameters<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['largedata', '/largedata/v4/devices/{trackingId}/metadata', params, keyArgs] as const
}

export function useGetLargedataV4DevicesTrackingIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DevicesTrackingIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4
          .devices(params)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLargedataV4DevicesTrackingIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DevicesTrackingIdMetadataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4.devices>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4
          .devices(params)
          .metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLargedataV4HealthKey() {
  return ['largedata', '/largedata/v4/health'] as const
}

export function useGetLargedataV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.largedata.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.largedata.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLargedataV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.largedata.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLargedataV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.largedata.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.largedata.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLargedataV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.largedata.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLargedataV4VersionKey() {
  return ['largedata', '/largedata/v4/version'] as const
}

export function useGetLargedataV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.largedata.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.largedata.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLargedataV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.largedata.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLargedataV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.largedata.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.largedata.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.largedata.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLargedataV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.largedata.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLargedataV4DataIdKey() {
  return ['largedata', '/largedata/v4/{dataId}', 'POST'] as const
}

export function usePostLargedataV4DataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[0]
        options?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLargedataV4DataIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[0]
        options?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[0]
            options?: Parameters<ReturnType<typeof client.largedata.v4>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.largedata.v4(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLargedataV4DataIdKey() {
  return ['largedata', '/largedata/v4/{dataId}', 'DELETE'] as const
}

export function useDeleteLargedataV4DataId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLargedataV4DataIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.largedata.v4>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.largedata.v4(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLargedataV4DataIdDataKey(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: Parameters<ReturnType<typeof client.largedata.v4>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['largedata', '/largedata/v4/{dataId}/data', params, keyArgs] as const
}

export function useGetLargedataV4DataIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DataIdDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4(params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLargedataV4DataIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DataIdDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4(params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLargedataV4DataIdMetadataKey(
  params: Parameters<typeof client.largedata.v4>[0],
) {
  return ['largedata', '/largedata/v4/{dataId}/metadata', params] as const
}

export function useGetLargedataV4DataIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DataIdMetadataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLargedataV4DataIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4>['metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DataIdMetadataKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4(params).metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLargedataV4DataIdPartsKey(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: Parameters<ReturnType<typeof client.largedata.v4>['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['largedata', '/largedata/v4/{dataId}/parts', params, keyArgs] as const
}

export function useGetLargedataV4DataIdParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4>['parts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DataIdPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4(params).parts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLargedataV4DataIdParts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.largedata.v4>['parts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLargedataV4DataIdPartsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.largedata.v4>['parts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.largedata.v4(params).parts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLargedataV4DataIdPartsPartNumberKey() {
  return ['largedata', '/largedata/v4/{dataId}/parts/{partNumber}', 'PUT'] as const
}

export function usePutLargedataV4DataIdPartsPartNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.largedata.v4>[0],
  params2: Parameters<ReturnType<typeof client.largedata.v4>['parts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLargedataV4DataIdPartsPartNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.largedata.v4>['parts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.largedata
          .v4(params)
          .parts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLocationsV4Key(options?: Parameters<typeof client.locations.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['locations', '/locations/v4', keyArgs] as const
}

export function useGetLocationsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locations.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocationsV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocationsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locations.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocationsV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locations.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLocationsV4Key() {
  return ['locations', '/locations/v4', 'POST'] as const
}

export function usePostLocationsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.locations.v4.post>[0]
      options?: Parameters<typeof client.locations.v4.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLocationsV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.locations.v4.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.locations.v4.post>[0]
        options?: Parameters<typeof client.locations.v4.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.locations.v4.post>[0]
            options?: Parameters<typeof client.locations.v4.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.locations.v4.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLocationsV4Key() {
  return ['locations', '/locations/v4', 'DELETE'] as const
}

export function useDeleteLocationsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.locations.v4.delete>[0]
      options: Parameters<typeof client.locations.v4.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLocationsV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.locations.v4.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.locations.v4.delete>[0]
        options: Parameters<typeof client.locations.v4.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.locations.v4.delete>[0]
            options: Parameters<typeof client.locations.v4.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.locations.v4.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLocationsV4HealthKey() {
  return ['locations', '/locations/v4/health'] as const
}

export function useGetLocationsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locations.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocationsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locations.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocationsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locations.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocationsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locations.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocationsV4VersionKey() {
  return ['locations', '/locations/v4/version'] as const
}

export function useGetLocationsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locations.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocationsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.locations.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocationsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.locations.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.locations.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.locations.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLocationsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.locations.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLocationsV4LocationIdKey(params: Parameters<typeof client.locations.v4>[0]) {
  return ['locations', '/locations/v4/{locationId}', params] as const
}

export function useGetLocationsV4LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.locations.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocationsV4LocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLocationsV4LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.locations.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLocationsV4LocationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.locations.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLocationsV4LocationIdKey() {
  return ['locations', '/locations/v4/{locationId}', 'PUT'] as const
}

export function usePutLocationsV4LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.locations.v4>['put']>[0]
        options?: Parameters<ReturnType<typeof client.locations.v4>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLocationsV4LocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.locations.v4>['put']>[0]
        options?: Parameters<ReturnType<typeof client.locations.v4>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.locations.v4>['put']>[0]
            options?: Parameters<ReturnType<typeof client.locations.v4>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.locations.v4(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLocationsV4LocationIdKey() {
  return ['locations', '/locations/v4/{locationId}', 'DELETE'] as const
}

export function useDeleteLocationsV4LocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLocationsV4LocationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.locations.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.locations.v4>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.locations.v4(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataV2DevicesBatchKey() {
  return ['metadata', '/metadata/v2/devices/batch', 'POST'] as const
}

export function usePostMetadataV2DevicesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.v2.devices.batch.post>[0]
      options?: Parameters<typeof client.metadata.v2.devices.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataV2DevicesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.metadata.v2.devices.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.v2.devices.batch.post>[0]
        options?: Parameters<typeof client.metadata.v2.devices.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.v2.devices.batch.post>[0]
            options?: Parameters<typeof client.metadata.v2.devices.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2.devices.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataV2DevicesTrackingIdKey(
  params: Parameters<typeof client.metadata.v2.devices>[0],
) {
  return ['metadata', '/metadata/v2/devices/{trackingId}', params] as const
}

export function useGetMetadataV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV2DevicesTrackingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV2DevicesTrackingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMetadataV2DevicesTrackingIdKey() {
  return ['metadata', '/metadata/v2/devices/{trackingId}', 'PUT'] as const
}

export function usePutMetadataV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMetadataV2DevicesTrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2.devices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMetadataV2DevicesTrackingIdKey() {
  return ['metadata', '/metadata/v2/devices/{trackingId}', 'DELETE'] as const
}

export function useDeleteMetadataV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataV2DevicesTrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.devices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2
          .devices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataV2GeofencesBatchKey() {
  return ['metadata', '/metadata/v2/geofences/batch', 'POST'] as const
}

export function usePostMetadataV2GeofencesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.v2.geofences.batch.post>[0]
      options?: Parameters<typeof client.metadata.v2.geofences.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataV2GeofencesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.metadata.v2.geofences.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.v2.geofences.batch.post>[0]
        options?: Parameters<typeof client.metadata.v2.geofences.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.v2.geofences.batch.post>[0]
            options?: Parameters<typeof client.metadata.v2.geofences.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2.geofences.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataV2GeofencesGeofenceIdKey(
  params: Parameters<typeof client.metadata.v2.geofences>[0],
) {
  return ['metadata', '/metadata/v2/geofences/{geofenceId}', params] as const
}

export function useGetMetadataV2GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.geofences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV2GeofencesGeofenceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.geofences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataV2GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.geofences>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV2GeofencesGeofenceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.geofences(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMetadataV2GeofencesGeofenceIdKey() {
  return ['metadata', '/metadata/v2/geofences/{geofenceId}', 'PUT'] as const
}

export function usePutMetadataV2GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.geofences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMetadataV2GeofencesGeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2
          .geofences(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMetadataV2GeofencesGeofenceIdKey() {
  return ['metadata', '/metadata/v2/geofences/{geofenceId}', 'DELETE'] as const
}

export function useDeleteMetadataV2GeofencesGeofenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.geofences>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataV2GeofencesGeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.geofences>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.geofences>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2
          .geofences(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataV2HealthKey() {
  return ['metadata', '/metadata/v2/health'] as const
}

export function useGetMetadataV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetadataV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metadata.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetadataV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metadata.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetadataV2SensorRulesBatchKey() {
  return ['metadata', '/metadata/v2/sensorRules/batch', 'POST'] as const
}

export function usePostMetadataV2SensorRulesBatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[0]
      options?: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataV2SensorRulesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.metadata.v2.sensorRules.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[0]
        options?: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[0]
            options?: Parameters<typeof client.metadata.v2.sensorRules.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2.sensorRules.batch.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataV2SensorRulesSensorRuleIdKey(
  params: Parameters<typeof client.metadata.v2.sensorRules>[0],
) {
  return ['metadata', '/metadata/v2/sensorRules/{sensorRuleId}', params] as const
}

export function useGetMetadataV2SensorRulesSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.sensorRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV2SensorRulesSensorRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.sensorRules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataV2SensorRulesSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.sensorRules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV2SensorRulesSensorRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.sensorRules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMetadataV2SensorRulesSensorRuleIdKey() {
  return ['metadata', '/metadata/v2/sensorRules/{sensorRuleId}', 'PUT'] as const
}

export function usePutMetadataV2SensorRulesSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.sensorRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMetadataV2SensorRulesSensorRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2
          .sensorRules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMetadataV2SensorRulesSensorRuleIdKey() {
  return ['metadata', '/metadata/v2/sensorRules/{sensorRuleId}', 'DELETE'] as const
}

export function useDeleteMetadataV2SensorRulesSensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v2.sensorRules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataV2SensorRulesSensorRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v2.sensorRules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v2
          .sensorRules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataV2VersionKey() {
  return ['metadata', '/metadata/v2/version'] as const
}

export function useGetMetadataV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetadataV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metadata.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metadata.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetadataV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metadata.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsV3HealthKey() {
  return ['notifications', '/notifications/v3/health'] as const
}

export function useGetNotificationsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsV3RegistrationChannelIdKey(
  params: Parameters<typeof client.notifications.v3.registration>[0],
) {
  return ['notifications', '/notifications/v3/registration/{channelId}', params] as const
}

export function useGetNotificationsV3RegistrationChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.v3.registration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3RegistrationChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3
          .registration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsV3RegistrationChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.v3.registration>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3RegistrationChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3
          .registration(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNotificationsV3RegistrationChannelIdKey() {
  return ['notifications', '/notifications/v3/registration/{channelId}', 'PUT'] as const
}

export function usePutNotificationsV3RegistrationChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.v3.registration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationsV3RegistrationChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[0]
            options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.v3
          .registration(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationsV3RegistrationChannelIdKey() {
  return ['notifications', '/notifications/v3/registration/{channelId}', 'DELETE'] as const
}

export function useDeleteNotificationsV3RegistrationChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.v3.registration>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationsV3RegistrationChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.notifications.v3.registration>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.notifications.v3.registration>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.notifications.v3.registration>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.v3
          .registration(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsV3RegistrationsKey(
  options?: Parameters<typeof client.notifications.v3.registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/v3/registrations', keyArgs] as const
}

export function useGetNotificationsV3Registrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.v3.registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3RegistrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3.registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsV3Registrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.v3.registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3RegistrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3.registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNotificationsV3RegistrationsKey() {
  return ['notifications', '/notifications/v3/registrations', 'POST'] as const
}

export function usePostNotificationsV3Registrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.notifications.v3.registrations.post>[0]
      options?: Parameters<typeof client.notifications.v3.registrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotificationsV3RegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.registrations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.notifications.v3.registrations.post>[0]
        options?: Parameters<typeof client.notifications.v3.registrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.notifications.v3.registrations.post>[0]
            options?: Parameters<typeof client.notifications.v3.registrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.v3.registrations.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNotificationsV3RegistrationsKey() {
  return ['notifications', '/notifications/v3/registrations', 'DELETE'] as const
}

export function useDeleteNotificationsV3Registrations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.notifications.v3.registrations.delete>[0]
      options: Parameters<typeof client.notifications.v3.registrations.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNotificationsV3RegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.registrations.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.notifications.v3.registrations.delete>[0]
        options: Parameters<typeof client.notifications.v3.registrations.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.notifications.v3.registrations.delete>[0]
            options: Parameters<typeof client.notifications.v3.registrations.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications.v3.registrations.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsV3VersionKey() {
  return ['notifications', '/notifications/v3/version'] as const
}

export function useGetNotificationsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsV3VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.notifications.v3.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistryV2DevicesDeviceOrExternalIdKey(
  params: Parameters<typeof client.registry.v2.devices>[0],
) {
  return ['registry', '/registry/v2/devices/{deviceOrExternalId}', params] as const
}

export function useGetRegistryV2DevicesDeviceOrExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2DevicesDeviceOrExternalIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2DevicesDeviceOrExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2DevicesDeviceOrExternalIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRegistryV2DevicesDeviceOrExternalIdKey() {
  return ['registry', '/registry/v2/devices/{deviceOrExternalId}', 'PUT'] as const
}

export function usePutRegistryV2DevicesDeviceOrExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRegistryV2DevicesDeviceOrExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2.devices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registry.v2.devices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRegistryV2DevicesDeviceOrExternalIdKey() {
  return ['registry', '/registry/v2/devices/{deviceOrExternalId}', 'DELETE'] as const
}

export function useDeleteRegistryV2DevicesDeviceOrExternalId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRegistryV2DevicesDeviceOrExternalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2.devices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registry.v2
          .devices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistryV2HealthKey() {
  return ['registry', '/registry/v2/health'] as const
}

export function useGetRegistryV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registry.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registry.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistryV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registry.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registry.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registry.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistryV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registry.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistryV2LicensesKey(
  options?: Parameters<typeof client.registry.v2.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registry', '/registry/v2/licenses', keyArgs] as const
}

export function useGetRegistryV2Licenses<
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registry.v2.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2LicensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2Licenses<
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registry.v2.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2LicensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registry.v2.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistryV2VersionKey() {
  return ['registry', '/registry/v2/version'] as const
}

export function useGetRegistryV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registry.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registry.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistryV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.registry.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.registry.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.registry.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.registry.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRegistryV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.registry.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistryV2AppIdDevicesKey(
  params: Parameters<typeof client.registry.v2>[0],
  options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registry', '/registry/v2/{appId}/devices', params, keyArgs] as const
}

export function useGetRegistryV2AppIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2AppIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2AppIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2AppIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegistryV2AppIdDevicesKey() {
  return ['registry', '/registry/v2/{appId}/devices', 'POST'] as const
}

export function usePostRegistryV2AppIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistryV2AppIdDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2>['devices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registry.v2(params).devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistryV2AppIdLicenseCountKey(
  params: Parameters<typeof client.registry.v2>[0],
) {
  return ['registry', '/registry/v2/{appId}/licenseCount', params] as const
}

export function useGetRegistryV2AppIdLicenseCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['licenseCount']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2AppIdLicenseCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).licenseCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2AppIdLicenseCount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['licenseCount']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2AppIdLicenseCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['licenseCount']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).licenseCount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRegistryV2AppIdOneDeviceKey() {
  return ['registry', '/registry/v2/{appId}/one-device', 'POST'] as const
}

export function usePostRegistryV2AppIdOneDevice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistryV2AppIdOneDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['one-device']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2>['one-device']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registry
          .v2(params)
          ['one-device'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRegistryV2JobIdResultsKey(
  params: Parameters<typeof client.registry.v2>[0],
  options?: Parameters<ReturnType<typeof client.registry.v2>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registry', '/registry/v2/{jobId}/results', params, keyArgs] as const
}

export function useGetRegistryV2JobIdResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2JobIdResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2JobIdResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2JobIdResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistryV2JobIdStatusKey(params: Parameters<typeof client.registry.v2>[0]) {
  return ['registry', '/registry/v2/{jobId}/status', params] as const
}

export function useGetRegistryV2JobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2JobIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2JobIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2JobIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRegistryV2TrackingIdKey(params: Parameters<typeof client.registry.v2>[0]) {
  return ['registry', '/registry/v2/{trackingId}', params] as const
}

export function useGetRegistryV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2TrackingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRegistryV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.registry.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRegistryV2TrackingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.registry.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRegistryV2TrackingIdKey() {
  return ['registry', '/registry/v2/{trackingId}', 'DELETE'] as const
}

export function useDeleteRegistryV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRegistryV2TrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registry.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRegistryV4ResourcesResourceTypeFindKey() {
  return ['registry', '/registry/v4/resources/{resourceType}/find', 'POST'] as const
}

export function usePostRegistryV4ResourcesResourceTypeFind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.registry.v4.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRegistryV4ResourcesResourceTypeFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.registry.v4.resources>['find']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[0]
        options?: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[0]
            options?: Parameters<ReturnType<typeof client.registry.v4.resources>['find']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.registry.v4
          .resources(params)
          .find.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostReportsV4Key() {
  return ['reports', '/reports/v4', 'POST'] as const
}

export function usePostReportsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.v4.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reports.v4.post>[0]
      options?: Parameters<typeof client.reports.v4.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportsV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reports.v4.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reports.v4.post>[0]
        options?: Parameters<typeof client.reports.v4.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reports.v4.post>[0]
            options?: Parameters<typeof client.reports.v4.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reports.v4.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportsV4HealthKey() {
  return ['reports', '/reports/v4/health'] as const
}

export function useGetReportsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reports.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reports.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsV4VersionKey() {
  return ['reports', '/reports/v4/version'] as const
}

export function useGetReportsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reports.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reports.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reports.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetReportsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reports.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReportsV4ReportIdKey(
  params: Parameters<typeof client.reports.v4>[0],
  options?: Parameters<ReturnType<typeof client.reports.v4>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reports', '/reports/v4/{reportId}', params, keyArgs] as const
}

export function useGetReportsV4ReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsV4ReportIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportsV4ReportId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.reports.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reports.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportsV4ReportIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reports.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reports.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRulesV4Key(options?: Parameters<typeof client.rules.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['rules', '/rules/v4', keyArgs] as const
}

export function useGetRulesV4<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesV4<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rules.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRulesV4Key() {
  return ['rules', '/rules/v4', 'POST'] as const
}

export function usePostRulesV4<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rules.v4.post>[0]
      options?: Parameters<typeof client.rules.v4.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRulesV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rules.v4.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rules.v4.post>[0]
        options?: Parameters<typeof client.rules.v4.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rules.v4.post>[0]
            options?: Parameters<typeof client.rules.v4.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules.v4.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRulesV4Key() {
  return ['rules', '/rules/v4', 'DELETE'] as const
}

export function useDeleteRulesV4<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.rules.v4.delete>[0]
      options: Parameters<typeof client.rules.v4.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRulesV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rules.v4.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.rules.v4.delete>[0]
        options: Parameters<typeof client.rules.v4.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.rules.v4.delete>[0]
            options: Parameters<typeof client.rules.v4.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules.v4.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRulesV4HealthKey() {
  return ['rules', '/rules/v4/health'] as const
}

export function useGetRulesV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRulesV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRulesV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rules.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRulesV4VersionKey() {
  return ['rules', '/rules/v4/version'] as const
}

export function useGetRulesV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRulesV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.rules.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetRulesV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.rules.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRulesV4RuleIdKey(params: Parameters<typeof client.rules.v4>[0]) {
  return ['rules', '/rules/v4/{ruleId}', params] as const
}

export function useGetRulesV4RuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rules.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesV4RuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRulesV4RuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.rules.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRulesV4RuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.rules.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRulesV4RuleIdKey() {
  return ['rules', '/rules/v4/{ruleId}', 'PUT'] as const
}

export function usePutRulesV4RuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.rules.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules.v4>['put']>[0]
        options?: Parameters<ReturnType<typeof client.rules.v4>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRulesV4RuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.rules.v4>['put']>[0]
        options?: Parameters<ReturnType<typeof client.rules.v4>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.rules.v4>['put']>[0]
            options?: Parameters<ReturnType<typeof client.rules.v4>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules.v4(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteRulesV4RuleIdKey() {
  return ['rules', '/rules/v4/{ruleId}', 'DELETE'] as const
}

export function useDeleteRulesV4RuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRulesV4RuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.rules.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.rules.v4>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rules.v4(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSensorsV3Key(options?: Parameters<typeof client.sensors.v3.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sensors', '/sensors/v3', keyArgs] as const
}

export function useGetSensorsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sensors.v3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSensorsV3Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSensorsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sensors.v3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSensorsV3Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSensorsV3Key() {
  return ['sensors', '/sensors/v3', 'POST'] as const
}

export function usePostSensorsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sensors.v3.post>[0]
      options?: Parameters<typeof client.sensors.v3.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSensorsV3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sensors.v3.post>[0]
        options?: Parameters<typeof client.sensors.v3.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sensors.v3.post>[0]
            options?: Parameters<typeof client.sensors.v3.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sensors.v3.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSensorsV3Key() {
  return ['sensors', '/sensors/v3', 'DELETE'] as const
}

export function useDeleteSensorsV3<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.sensors.v3.delete>[0]
      options: Parameters<typeof client.sensors.v3.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSensorsV3Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sensors.v3.delete>[0]
        options: Parameters<typeof client.sensors.v3.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sensors.v3.delete>[0]
            options: Parameters<typeof client.sensors.v3.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.sensors.v3.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSensorsV3HealthKey() {
  return ['sensors', '/sensors/v3/health'] as const
}

export function useGetSensorsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sensors.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSensorsV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSensorsV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sensors.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSensorsV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSensorsV3VersionKey() {
  return ['sensors', '/sensors/v3/version'] as const
}

export function useGetSensorsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sensors.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSensorsV3VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSensorsV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.sensors.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sensors.v3.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sensors.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSensorsV3VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sensors.v3.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSensorsV3SensorRuleIdKey(params: Parameters<typeof client.sensors.v3>[0]) {
  return ['sensors', '/sensors/v3/{sensorRuleId}', params] as const
}

export function useGetSensorsV3SensorRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sensors.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sensors.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSensorsV3SensorRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSensorsV3SensorRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sensors.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sensors.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSensorsV3SensorRuleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sensors.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSensorsV3SensorRuleIdKey() {
  return ['sensors', '/sensors/v3/{sensorRuleId}', 'PUT'] as const
}

export function usePutSensorsV3SensorRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.sensors.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sensors.v3>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sensors.v3>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSensorsV3SensorRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sensors.v3>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sensors.v3>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sensors.v3>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sensors.v3>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sensors.v3(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSensorsV3SensorRuleIdKey() {
  return ['sensors', '/sensors/v3/{sensorRuleId}', 'DELETE'] as const
}

export function useDeleteSensorsV3SensorRuleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sensors.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSensorsV3SensorRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sensors.v3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sensors.v3>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sensors.v3(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShadowsV2BatchKey() {
  return ['shadows', '/shadows/v2/batch', 'POST'] as const
}

export function usePostShadowsV2Batch<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v2.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shadows.v2.batch.post>[0]
      options?: Parameters<typeof client.shadows.v2.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShadowsV2BatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shadows.v2.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shadows.v2.batch.post>[0]
        options?: Parameters<typeof client.shadows.v2.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shadows.v2.batch.post>[0]
            options?: Parameters<typeof client.shadows.v2.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shadows.v2.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShadowsV2HealthKey() {
  return ['shadows', '/shadows/v2/health'] as const
}

export function useGetShadowsV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shadows.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShadowsV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shadows.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShadowsV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shadows.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShadowsV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shadows.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShadowsV2VersionKey() {
  return ['shadows', '/shadows/v2/version'] as const
}

export function useGetShadowsV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shadows.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShadowsV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shadows.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShadowsV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shadows.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShadowsV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shadows.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShadowsV2TrackingIdKey(params: Parameters<typeof client.shadows.v2>[0]) {
  return ['shadows', '/shadows/v2/{trackingId}', params] as const
}

export function useGetShadowsV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shadows.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV2TrackingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShadowsV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shadows.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV2TrackingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutShadowsV2TrackingIdKey() {
  return ['shadows', '/shadows/v2/{trackingId}', 'PUT'] as const
}

export function usePutShadowsV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shadows.v2>['put']>[0]
        options: Parameters<ReturnType<typeof client.shadows.v2>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutShadowsV2TrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shadows.v2>['put']>[0]
        options: Parameters<ReturnType<typeof client.shadows.v2>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shadows.v2>['put']>[0]
            options: Parameters<ReturnType<typeof client.shadows.v2>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shadows.v2(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShadowsV2TrackingIdKey() {
  return ['shadows', '/shadows/v2/{trackingId}', 'DELETE'] as const
}

export function useDeleteShadowsV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShadowsV2TrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shadows.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.shadows.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shadows.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShadowsV2TrackingIdStateKey(
  params: Parameters<typeof client.shadows.v2>[0],
  params2: Parameters<ReturnType<typeof client.shadows.v2>>[0],
) {
  return ['shadows', '/shadows/v2/{trackingId}/{state}', params, params2] as const
}

export function useGetShadowsV2TrackingIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  params2: Parameters<ReturnType<typeof client.shadows.v2>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV2TrackingIdStateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShadowsV2TrackingIdState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  params2: Parameters<ReturnType<typeof client.shadows.v2>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV2TrackingIdStateKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShadowsV2TrackingIdStateSelectorKey(
  params: Parameters<typeof client.shadows.v2>[0],
  params2: Parameters<ReturnType<typeof client.shadows.v2>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>>[0],
) {
  return [
    'shadows',
    '/shadows/v2/{trackingId}/{state}/{selector}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetShadowsV2TrackingIdStateSelector<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  params2: Parameters<ReturnType<typeof client.shadows.v2>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV2TrackingIdStateSelectorKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShadowsV2TrackingIdStateSelector<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.shadows.v2>[0],
  params2: Parameters<ReturnType<typeof client.shadows.v2>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.shadows.v2>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV2TrackingIdStateSelectorKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.shadows.v2>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v2(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShadowsV4Key(options?: Parameters<typeof client.shadows.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shadows', '/shadows/v4', keyArgs] as const
}

export function useGetShadowsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shadows.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShadowsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shadows.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shadows.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShadowsV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shadows.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shadows.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShipmentReportsV4Key() {
  return ['shipment-reports', '/shipment-reports/v4', 'POST'] as const
}

export function usePostShipmentReportsV4<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['shipment-reports']['v4']['post']>[0]
      options?: Parameters<(typeof client)['shipment-reports']['v4']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShipmentReportsV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['shipment-reports']['v4']['post']>[0]
        options?: Parameters<(typeof client)['shipment-reports']['v4']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['shipment-reports']['v4']['post']>[0]
            options?: Parameters<(typeof client)['shipment-reports']['v4']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['shipment-reports'].v4.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentReportsV4HealthKey() {
  return ['shipment-reports', '/shipment-reports/v4/health'] as const
}

export function useGetShipmentReportsV4Health<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['shipment-reports']['v4']['health']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports'].v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentReportsV4Health<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['shipment-reports']['v4']['health']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['health']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports'].v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentReportsV4VersionKey() {
  return ['shipment-reports', '/shipment-reports/v4/version'] as const
}

export function useGetShipmentReportsV4Version<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['shipment-reports']['v4']['version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports'].v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentReportsV4Version<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['shipment-reports']['v4']['version']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['shipment-reports']['v4']['version']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports'].v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentReportsV4ShipmentReportIdStatusKey(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
) {
  return ['shipment-reports', '/shipment-reports/v4/{shipmentReportId}/status', params] as const
}

export function useGetShipmentReportsV4ShipmentReportIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4ShipmentReportIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports']
          .v4(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentReportsV4ShipmentReportIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4ShipmentReportIdStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports']
          .v4(params)
          .status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentReportsV4ShipmentReportIdSummaryKey(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
) {
  return ['shipment-reports', '/shipment-reports/v4/{shipmentReportId}/summary', params] as const
}

export function useGetShipmentReportsV4ShipmentReportIdSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4ShipmentReportIdSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports']
          .v4(params)
          .summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentReportsV4ShipmentReportIdSummary<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4ShipmentReportIdSummaryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>['summary']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports']
          .v4(params)
          .summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentReportsV4ShipmentReportIdMetricKey(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  params2: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>>[0],
) {
  return [
    'shipment-reports',
    '/shipment-reports/v4/{shipmentReportId}/{metric}',
    params,
    params2,
  ] as const
}

export function useGetShipmentReportsV4ShipmentReportIdMetric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  params2: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4ShipmentReportIdMetricKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports']
          .v4(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentReportsV4ShipmentReportIdMetric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['shipment-reports']['v4']>[0],
  params2: Parameters<ReturnType<(typeof client)['shipment-reports']['v4']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentReportsV4ShipmentReportIdMetricKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['shipment-reports']['v4']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['shipment-reports']
          .v4(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentsV4Key(options?: Parameters<typeof client.shipments.v4.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipments', '/shipments/v4', keyArgs] as const
}

export function useGetShipmentsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShipmentsV4Key() {
  return ['shipments', '/shipments/v4', 'POST'] as const
}

export function usePostShipmentsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shipments.v4.post>[0]
      options?: Parameters<typeof client.shipments.v4.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShipmentsV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shipments.v4.post>[0]
        options?: Parameters<typeof client.shipments.v4.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shipments.v4.post>[0]
            options?: Parameters<typeof client.shipments.v4.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShipmentsV4Key() {
  return ['shipments', '/shipments/v4', 'DELETE'] as const
}

export function useDeleteShipmentsV4<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.shipments.v4.delete>[0]
      options: Parameters<typeof client.shipments.v4.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShipmentsV4Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.shipments.v4.delete>[0]
        options: Parameters<typeof client.shipments.v4.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.shipments.v4.delete>[0]
            options: Parameters<typeof client.shipments.v4.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentsV4HealthKey() {
  return ['shipments', '/shipments/v4/health'] as const
}

export function useGetShipmentsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShipmentsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4Health<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShipmentsV4HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentsV4PlansKey(
  options?: Parameters<typeof client.shipments.v4.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipments', '/shipments/v4/plans', keyArgs] as const
}

export function useGetShipmentsV4Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4PlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4PlansKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostShipmentsV4PlansKey() {
  return ['shipments', '/shipments/v4/plans', 'POST'] as const
}

export function usePostShipmentsV4Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shipments.v4.plans.post>[0]
      options?: Parameters<typeof client.shipments.v4.plans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShipmentsV4PlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shipments.v4.plans.post>[0]
        options?: Parameters<typeof client.shipments.v4.plans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shipments.v4.plans.post>[0]
            options?: Parameters<typeof client.shipments.v4.plans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4.plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteShipmentsV4PlansKey() {
  return ['shipments', '/shipments/v4/plans', 'DELETE'] as const
}

export function useDeleteShipmentsV4Plans<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.shipments.v4.plans.delete>[0]
      options: Parameters<typeof client.shipments.v4.plans.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShipmentsV4PlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.shipments.v4.plans.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.shipments.v4.plans.delete>[0]
        options: Parameters<typeof client.shipments.v4.plans.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.shipments.v4.plans.delete>[0]
            options: Parameters<typeof client.shipments.v4.plans.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4.plans.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentsV4PlansShipmentPlanIdKey(
  params: Parameters<typeof client.shipments.v4.plans>[0],
) {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}', params] as const
}

export function useGetShipmentsV4PlansShipmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4PlansShipmentPlanIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4PlansShipmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4PlansShipmentPlanIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteShipmentsV4PlansShipmentPlanIdKey() {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}', 'DELETE'] as const
}

export function useDeleteShipmentsV4PlansShipmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShipmentsV4PlansShipmentPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4
          .plans(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchShipmentsV4PlansShipmentPlanIdKey() {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}', 'PATCH'] as const
}

export function usePatchShipmentsV4PlansShipmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchShipmentsV4PlansShipmentPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4.plans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4.plans>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4.plans(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentsV4PlansShipmentPlanIdSegmentPlanIdKey(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4.plans>>[0],
) {
  return [
    'shipments',
    '/shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}',
    params,
    params2,
  ] as const
}

export function useGetShipmentsV4PlansShipmentPlanIdSegmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4.plans>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4PlansShipmentPlanIdSegmentPlanIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.plans(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4PlansShipmentPlanIdSegmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4.plans>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4PlansShipmentPlanIdSegmentPlanIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.plans(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchShipmentsV4PlansShipmentPlanIdSegmentPlanIdKey() {
  return ['shipments', '/shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}', 'PATCH'] as const
}

export function usePatchShipmentsV4PlansShipmentPlanIdSegmentPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4.plans>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4.plans>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchShipmentsV4PlansShipmentPlanIdSegmentPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.shipments.v4.plans>>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4
          .plans(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentsV4VersionKey() {
  return ['shipments', '/shipments/v4/version'] as const
}

export function useGetShipmentsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShipmentsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4Version<
  TError = Exclude<Awaited<ReturnType<typeof client.shipments.v4.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.shipments.v4.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.shipments.v4.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetShipmentsV4VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.shipments.v4.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetShipmentsV4ShipmentIdKey(params: Parameters<typeof client.shipments.v4>[0]) {
  return ['shipments', '/shipments/v4/{shipmentId}', params] as const
}

export function useGetShipmentsV4ShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipments.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4ShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4ShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipments.v4>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4ShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteShipmentsV4ShipmentIdKey() {
  return ['shipments', '/shipments/v4/{shipmentId}', 'DELETE'] as const
}

export function useDeleteShipmentsV4ShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteShipmentsV4ShipmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchShipmentsV4ShipmentIdKey() {
  return ['shipments', '/shipments/v4/{shipmentId}', 'PATCH'] as const
}

export function usePatchShipmentsV4ShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchShipmentsV4ShipmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.shipments.v4>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments.v4(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentsV4ShipmentIdSegmentIdKey(
  params: Parameters<typeof client.shipments.v4>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4>>[0],
) {
  return ['shipments', '/shipments/v4/{shipmentId}/{segmentId}', params, params2] as const
}

export function useGetShipmentsV4ShipmentIdSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4ShipmentIdSegmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4ShipmentIdSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4ShipmentIdSegmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchShipmentsV4ShipmentIdSegmentIdKey() {
  return ['shipments', '/shipments/v4/{shipmentId}/{segmentId}', 'PATCH'] as const
}

export function usePatchShipmentsV4ShipmentIdSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  params2: Parameters<ReturnType<typeof client.shipments.v4>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchShipmentsV4ShipmentIdSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.shipments.v4>>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.shipments
          .v4(params)(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetShipmentsV4TrackingIdSegmentsKey(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: Parameters<ReturnType<typeof client.shipments.v4>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['shipments', '/shipments/v4/{trackingId}/segments', params, keyArgs] as const
}

export function useGetShipmentsV4TrackingIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipments.v4>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4TrackingIdSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4(params).segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetShipmentsV4TrackingIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.shipments.v4>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.shipments.v4>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetShipmentsV4TrackingIdSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.shipments.v4>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.shipments.v4(params).segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTracesV2HealthKey() {
  return ['traces', '/traces/v2/health'] as const
}

export function useGetTracesV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.traces.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.traces.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTracesV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traces.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTracesV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.traces.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.traces.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTracesV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.traces.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traces.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTracesV2VersionKey() {
  return ['traces', '/traces/v2/version'] as const
}

export function useGetTracesV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.traces.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.traces.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.traces.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTracesV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.traces.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traces.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTracesV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.traces.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.traces.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.traces.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTracesV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.traces.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traces.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTracesV2TrackingIdKey(
  params: Parameters<typeof client.traces.v2>[0],
  options?: Parameters<ReturnType<typeof client.traces.v2>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['traces', '/traces/v2/{trackingId}', params, keyArgs] as const
}

export function useGetTracesV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.traces.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.traces.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTracesV2TrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traces.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTracesV2TrackingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.traces.v2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.traces.v2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTracesV2TrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traces.v2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.traces.v2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTracesV2TrackingIdKey() {
  return ['traces', '/traces/v2/{trackingId}', 'DELETE'] as const
}

export function useDeleteTracesV2TrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.traces.v2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTracesV2TrackingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.traces.v2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.traces.v2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.traces.v2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransitionsV2DevicesTrackingIdKey(
  params: Parameters<typeof client.transitions.v2.devices>[0],
  options?: Parameters<ReturnType<typeof client.transitions.v2.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transitions', '/transitions/v2/devices/{trackingId}', params, keyArgs] as const
}

export function useGetTransitionsV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions.v2.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transitions.v2.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsV2DevicesTrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.v2.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitionsV2DevicesTrackingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions.v2.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transitions.v2.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsV2DevicesTrackingIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions.v2.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.v2.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransitionsV2HealthKey() {
  return ['transitions', '/transitions/v2/health'] as const
}

export function useGetTransitionsV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transitions.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsV2HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transitions.v2.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitionsV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transitions.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsV2HealthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transitions.v2.health.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransitionsV2VersionKey() {
  return ['transitions', '/transitions/v2/version'] as const
}

export function useGetTransitionsV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transitions.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsV2VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.transitions.v2.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitionsV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transitions.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsV2VersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.transitions.v2.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersV2DevicesKey(
  options?: Parameters<typeof client.users.v2.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/v2/devices', keyArgs] as const
}

export function useGetUsersV2Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.v2.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersV2DevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.v2.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersV2Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.v2.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUsersV2DevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.v2.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.v2.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUsersV2HealthKey() {
  return ['users', '/users/v2/health'] as const
}

export function useGetUsersV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersV2LoginKey() {
  return ['users', '/users/v2/login', 'POST'] as const
}

export function usePostUsersV2Login<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.v2.login.post>[0]
      options?: Parameters<typeof client.users.v2.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersV2LoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.v2.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.v2.login.post>[0]
        options?: Parameters<typeof client.users.v2.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.v2.login.post>[0]
            options?: Parameters<typeof client.users.v2.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.v2.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersV2RefreshKey() {
  return ['users', '/users/v2/refresh', 'POST'] as const
}

export function usePostUsersV2Refresh<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.v2.refresh.post>[0]
      options?: Parameters<typeof client.users.v2.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersV2RefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.v2.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.v2.refresh.post>[0]
        options?: Parameters<typeof client.users.v2.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.v2.refresh.post>[0]
            options?: Parameters<typeof client.users.v2.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.v2.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersV2TokenExchangeKey() {
  return ['users', '/users/v2/tokenExchange', 'POST'] as const
}

export function usePostUsersV2TokenExchange<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.v2.tokenExchange.post>[0]
      options?: Parameters<typeof client.users.v2.tokenExchange.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersV2TokenExchangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.users.v2.tokenExchange.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.v2.tokenExchange.post>[0]
        options?: Parameters<typeof client.users.v2.tokenExchange.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.v2.tokenExchange.post>[0]
            options?: Parameters<typeof client.users.v2.tokenExchange.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.v2.tokenExchange.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersV2VersionKey() {
  return ['users', '/users/v2/version'] as const
}

export function useGetUsersV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.users.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2IndexKey() {
  return ['v2', '/v2/', 'POST'] as const
}

export function usePostV2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.v2.post>[0]; options: Parameters<typeof client.v2.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2IndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.post>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.v2.post>[0]; options: Parameters<typeof client.v2.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.post>[0]
            options: Parameters<typeof client.v2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2HealthKey() {
  return ['v2', '/v2/health'] as const
}

export function useGetV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2TimestampKey() {
  return ['v2', '/v2/timestamp'] as const
}

export function useGetV2Timestamp<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.timestamp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.timestamp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2TimestampKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.timestamp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Timestamp<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.timestamp.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.timestamp.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2TimestampKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.timestamp.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.timestamp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2TokenKey() {
  return ['v2', '/v2/token', 'POST'] as const
}

export function usePostV2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.token.post>[0]
      options: Parameters<typeof client.v2.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.token.post>[0]
        options: Parameters<typeof client.v2.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.token.post>[0]
            options: Parameters<typeof client.v2.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VersionKey() {
  return ['v2', '/v2/version'] as const
}

export function useGetV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Version<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3IndexKey() {
  return ['v3', '/v3/', 'POST'] as const
}

export function usePostV3Index<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.v3.post>[0]; options: Parameters<typeof client.v3.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3IndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.post>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.v3.post>[0]; options: Parameters<typeof client.v3.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.post>[0]
            options: Parameters<typeof client.v3.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BatchKey() {
  return ['v3', '/v3/batch', 'POST'] as const
}

export function usePostV3Batch<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v3.batch.post>[0]
      options: Parameters<typeof client.v3.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v3.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v3.batch.post>[0]
        options: Parameters<typeof client.v3.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v3.batch.post>[0]
            options: Parameters<typeof client.v3.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3HealthKey() {
  return ['v3', '/v3/health'] as const
}

export function useGetV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3VersionKey() {
  return ['v3', '/v3/version'] as const
}

export function useGetV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3Version<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v3.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV3VersionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.version.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
