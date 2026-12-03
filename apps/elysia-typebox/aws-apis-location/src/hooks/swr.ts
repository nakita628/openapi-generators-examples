import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGeofencingKey() {
  return ['geofencing'] as const
}

export function getMapsKey() {
  return ['maps'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getPlacesKey() {
  return ['places'] as const
}

export function getRoutesKey() {
  return ['routes'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTrackingKey() {
  return ['tracking'] as const
}

export function getPostTrackingV0TrackersTrackerNameConsumersKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/consumers', 'POST'] as const
}

export function usePostTrackingV0TrackersTrackerNameConsumers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNameConsumersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .consumers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingV0TrackersTrackerNameDeletePositionsKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/delete-positions', 'POST'] as const
}

export function usePostTrackingV0TrackersTrackerNameDeletePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNameDeletePositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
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
              ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          ['delete-positions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeofencingV0CollectionsCollectionNameDeleteGeofencesKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/delete-geofences',
    'POST',
  ] as const
}

export function usePostGeofencingV0CollectionsCollectionNameDeleteGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencingV0CollectionsCollectionNameDeleteGeofencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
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
              ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          ['delete-geofences'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeofencingV0CollectionsCollectionNamePositionsKey() {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}/positions', 'POST'] as const
}

export function usePostGeofencingV0CollectionsCollectionNamePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencingV0CollectionsCollectionNamePositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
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
              ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          .positions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingV0TrackersTrackerNameGetPositionsKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/get-positions', 'POST'] as const
}

export function usePostTrackingV0TrackersTrackerNameGetPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNameGetPositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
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
              ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          ['get-positions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeofencingV0CollectionsCollectionNamePutGeofencesKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/put-geofences',
    'POST',
  ] as const
}

export function usePostGeofencingV0CollectionsCollectionNamePutGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencingV0CollectionsCollectionNamePutGeofencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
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
              ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          ['put-geofences'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingV0TrackersTrackerNamePositionsKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/positions', 'POST'] as const
}

export function usePostTrackingV0TrackersTrackerNamePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNamePositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.tracking.v0.trackers>['positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .positions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutesV0CalculatorsCalculatorNameCalculateRouteKey() {
  return ['routes', '/routes/v0/calculators/{CalculatorName}/calculate/route', 'POST'] as const
}

export function usePostRoutesV0CalculatorsCalculatorNameCalculateRoute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutesV0CalculatorsCalculatorNameCalculateRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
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
              ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.routes.v0
          .calculators(params)
          .calculate.route.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixKey() {
  return [
    'routes',
    '/routes/v0/calculators/{CalculatorName}/calculate/route-matrix',
    'POST',
  ] as const
}

export function usePostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrix<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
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
              ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.routes.v0
          .calculators(params)
          .calculate['route-matrix'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeofencingV0CollectionsKey() {
  return ['geofencing', '/geofencing/v0/collections', 'POST'] as const
}

export function usePostGeofencingV0Collections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.geofencing.v0.collections.post>[0]
      options?: Parameters<typeof client.geofencing.v0.collections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencingV0CollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.geofencing.v0.collections.post>[0]
        options?: Parameters<typeof client.geofencing.v0.collections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.geofencing.v0.collections.post>[0]
            options?: Parameters<typeof client.geofencing.v0.collections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0.collections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataV0KeysKey() {
  return ['metadata', '/metadata/v0/keys', 'POST'] as const
}

export function usePostMetadataV0Keys<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.v0.keys.post>[0]
      options?: Parameters<typeof client.metadata.v0.keys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataV0KeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.v0.keys.post>[0]
        options?: Parameters<typeof client.metadata.v0.keys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.v0.keys.post>[0]
            options?: Parameters<typeof client.metadata.v0.keys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v0.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMapsV0MapsKey() {
  return ['maps', '/maps/v0/maps', 'POST'] as const
}

export function usePostMapsV0Maps<
  TError = Exclude<Awaited<ReturnType<typeof client.maps.v0.maps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.maps.v0.maps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.maps.v0.maps.post>[0]
      options?: Parameters<typeof client.maps.v0.maps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMapsV0MapsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.maps.v0.maps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.maps.v0.maps.post>[0]
        options?: Parameters<typeof client.maps.v0.maps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.maps.v0.maps.post>[0]
            options?: Parameters<typeof client.maps.v0.maps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.maps.v0.maps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlacesV0IndexesKey() {
  return ['places', '/places/v0/indexes', 'POST'] as const
}

export function usePostPlacesV0Indexes<
  TError = Exclude<Awaited<ReturnType<typeof client.places.v0.indexes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.places.v0.indexes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.places.v0.indexes.post>[0]
      options?: Parameters<typeof client.places.v0.indexes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlacesV0IndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.places.v0.indexes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.places.v0.indexes.post>[0]
        options?: Parameters<typeof client.places.v0.indexes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.places.v0.indexes.post>[0]
            options?: Parameters<typeof client.places.v0.indexes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0.indexes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutesV0CalculatorsKey() {
  return ['routes', '/routes/v0/calculators', 'POST'] as const
}

export function usePostRoutesV0Calculators<
  TError = Exclude<Awaited<ReturnType<typeof client.routes.v0.calculators.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.routes.v0.calculators.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.routes.v0.calculators.post>[0]
      options?: Parameters<typeof client.routes.v0.calculators.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutesV0CalculatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.routes.v0.calculators.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.routes.v0.calculators.post>[0]
        options?: Parameters<typeof client.routes.v0.calculators.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.routes.v0.calculators.post>[0]
            options?: Parameters<typeof client.routes.v0.calculators.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.routes.v0.calculators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingV0TrackersKey() {
  return ['tracking', '/tracking/v0/trackers', 'POST'] as const
}

export function usePostTrackingV0Trackers<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tracking.v0.trackers.post>[0]
      options?: Parameters<typeof client.tracking.v0.trackers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tracking.v0.trackers.post>[0]
        options?: Parameters<typeof client.tracking.v0.trackers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tracking.v0.trackers.post>[0]
            options?: Parameters<typeof client.tracking.v0.trackers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0.trackers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGeofencingV0CollectionsCollectionNameKey(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
) {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}', params] as const
}

export function useGetGeofencingV0CollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencingV0CollectionsCollectionNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofencing.v0.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofencingV0CollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencingV0CollectionsCollectionNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofencing.v0.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteGeofencingV0CollectionsCollectionNameKey() {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}', 'DELETE'] as const
}

export function useDeleteGeofencingV0CollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGeofencingV0CollectionsCollectionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGeofencingV0CollectionsCollectionNameKey() {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}', 'PATCH'] as const
}

export function usePatchGeofencingV0CollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGeofencingV0CollectionsCollectionNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetadataV0KeysKeyNameKey(
  params: Parameters<typeof client.metadata.v0.keys>[0],
) {
  return ['metadata', '/metadata/v0/keys/{KeyName}', params] as const
}

export function useGetMetadataV0KeysKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV0KeysKeyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v0.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetadataV0KeysKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetadataV0KeysKeyNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metadata.v0.keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMetadataV0KeysKeyNameKey() {
  return ['metadata', '/metadata/v0/keys/{KeyName}', 'DELETE'] as const
}

export function useDeleteMetadataV0KeysKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMetadataV0KeysKeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v0.keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMetadataV0KeysKeyNameKey() {
  return ['metadata', '/metadata/v0/keys/{KeyName}', 'PATCH'] as const
}

export function usePatchMetadataV0KeysKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMetadataV0KeysKeyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v0.keys(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMapsV0MapsMapNameKey(params: Parameters<typeof client.maps.v0.maps>[0]) {
  return ['maps', '/maps/v0/maps/{MapName}', params] as const
}

export function useGetMapsV0MapsMapName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0.maps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsV0MapsMapName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0.maps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMapsV0MapsMapNameKey() {
  return ['maps', '/maps/v0/maps/{MapName}', 'DELETE'] as const
}

export function useDeleteMapsV0MapsMapName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMapsV0MapsMapNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.maps.v0.maps(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMapsV0MapsMapNameKey() {
  return ['maps', '/maps/v0/maps/{MapName}', 'PATCH'] as const
}

export function usePatchMapsV0MapsMapName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMapsV0MapsMapNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.maps.v0.maps(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlacesV0IndexesIndexNameKey(
  params: Parameters<typeof client.places.v0.indexes>[0],
) {
  return ['places', '/places/v0/indexes/{IndexName}', params] as const
}

export function useGetPlacesV0IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.places.v0.indexes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlacesV0IndexesIndexNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.places.v0.indexes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlacesV0IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.places.v0.indexes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlacesV0IndexesIndexNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.places.v0.indexes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePlacesV0IndexesIndexNameKey() {
  return ['places', '/places/v0/indexes/{IndexName}', 'DELETE'] as const
}

export function useDeletePlacesV0IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePlacesV0IndexesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0.indexes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPlacesV0IndexesIndexNameKey() {
  return ['places', '/places/v0/indexes/{IndexName}', 'PATCH'] as const
}

export function usePatchPlacesV0IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPlacesV0IndexesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0.indexes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoutesV0CalculatorsCalculatorNameKey(
  params: Parameters<typeof client.routes.v0.calculators>[0],
) {
  return ['routes', '/routes/v0/calculators/{CalculatorName}', params] as const
}

export function useGetRoutesV0CalculatorsCalculatorName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutesV0CalculatorsCalculatorNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.routes.v0.calculators(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutesV0CalculatorsCalculatorName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutesV0CalculatorsCalculatorNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.routes.v0.calculators(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteRoutesV0CalculatorsCalculatorNameKey() {
  return ['routes', '/routes/v0/calculators/{CalculatorName}', 'DELETE'] as const
}

export function useDeleteRoutesV0CalculatorsCalculatorName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteRoutesV0CalculatorsCalculatorNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.routes.v0
          .calculators(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRoutesV0CalculatorsCalculatorNameKey() {
  return ['routes', '/routes/v0/calculators/{CalculatorName}', 'PATCH'] as const
}

export function usePatchRoutesV0CalculatorsCalculatorName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoutesV0CalculatorsCalculatorNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.routes.v0
          .calculators(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingV0TrackersTrackerNameKey(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
) {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}', params] as const
}

export function useGetTrackingV0TrackersTrackerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingV0TrackersTrackerNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking.v0.trackers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingV0TrackersTrackerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingV0TrackersTrackerNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking.v0.trackers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTrackingV0TrackersTrackerNameKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}', 'DELETE'] as const
}

export function useDeleteTrackingV0TrackersTrackerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTrackingV0TrackersTrackerNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTrackingV0TrackersTrackerNameKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}', 'PATCH'] as const
}

export function usePatchTrackingV0TrackersTrackerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTrackingV0TrackersTrackerNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTrackingV0TrackersTrackerNameConsumersConsumerArnKey() {
  return [
    'tracking',
    '/tracking/v0/trackers/{TrackerName}/consumers/{ConsumerArn}',
    'DELETE',
  ] as const
}

export function useDeleteTrackingV0TrackersTrackerNameConsumersConsumerArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTrackingV0TrackersTrackerNameConsumersConsumerArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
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
              ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .consumers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestKey(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['devices']>[0],
) {
  return [
    'tracking',
    '/tracking/v0/trackers/{TrackerName}/devices/{DeviceId}/positions/latest',
    params,
    params2,
  ] as const
}

export function useGetTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tracking.v0.trackers>['devices']
        >['positions']['latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tracking.v0.trackers>['devices']
            >['positions']['latest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.tracking.v0.trackers>['devices']
      >['positions']['latest']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tracking.v0.trackers>['devices']
            >['positions']['latest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .devices(params2)
          .positions.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tracking.v0.trackers>['devices']
        >['positions']['latest']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tracking.v0.trackers>['devices']
            >['positions']['latest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.tracking.v0.trackers>['devices']
      >['positions']['latest']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tracking.v0.trackers>['devices']
            >['positions']['latest']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .devices(params2)
          .positions.latest.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsKey() {
  return [
    'tracking',
    '/tracking/v0/trackers/{TrackerName}/devices/{DeviceId}/list-positions',
    'POST',
  ] as const
}

export function usePostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tracking.v0.trackers>['devices']
        >['list-positions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tracking.v0.trackers>['devices']
            >['list-positions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.tracking.v0.trackers>['devices']
          >['list-positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.tracking.v0.trackers>['devices']
          >['list-positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.tracking.v0.trackers>['devices']
            >['list-positions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.tracking.v0.trackers>['devices']
          >['list-positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.tracking.v0.trackers>['devices']
          >['list-positions']['post']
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
              ReturnType<
                ReturnType<typeof client.tracking.v0.trackers>['devices']
              >['list-positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.tracking.v0.trackers>['devices']
              >['list-positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          .devices(params2)
          ['list-positions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdKey(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  params2: Parameters<ReturnType<typeof client.geofencing.v0.collections>['geofences']>[0],
) {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
    params,
    params2,
  ] as const
}

export function useGetGeofencingV0CollectionsCollectionNameGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  params2: Parameters<ReturnType<typeof client.geofencing.v0.collections>['geofences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          .geofences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGeofencingV0CollectionsCollectionNameGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  params2: Parameters<ReturnType<typeof client.geofencing.v0.collections>['geofences']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          .geofences(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
    'PUT',
  ] as const
}

export function usePutGeofencingV0CollectionsCollectionNameGeofencesGeofenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  params2: Parameters<ReturnType<typeof client.geofencing.v0.collections>['geofences']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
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
              ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          .geofences(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeKey(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['glyphs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'maps',
    '/maps/v0/maps/{MapName}/glyphs/{FontStack}/{FontUnicodeRange}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['glyphs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          .glyphs(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['glyphs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          .glyphs(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapsV0MapsMapNameSpritesFileNameKey(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['sprites']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maps', '/maps/v0/maps/{MapName}/sprites/{FileName}', params, params2, keyArgs] as const
}

export function useGetMapsV0MapsMapNameSpritesFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['sprites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameSpritesFileNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          .sprites(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsV0MapsMapNameSpritesFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['sprites']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameSpritesFileNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          .sprites(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapsV0MapsMapNameStyleDescriptorKey(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maps', '/maps/v0/maps/{MapName}/style-descriptor', params, keyArgs] as const
}

export function useGetMapsV0MapsMapNameStyleDescriptor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameStyleDescriptorKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          ['style-descriptor'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsV0MapsMapNameStyleDescriptor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameStyleDescriptorKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          ['style-descriptor'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMapsV0MapsMapNameTilesZXYKey(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'maps',
    '/maps/v0/maps/{MapName}/tiles/{Z}/{X}/{Y}',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetMapsV0MapsMapNameTilesZXY<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameTilesZXYKey(params, params2, params3, params4, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          .tiles(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMapsV0MapsMapNameTilesZXY<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['tiles']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMapsV0MapsMapNameTilesZXYKey(params, params2, params3, params4, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.maps.v0
          .maps(params)
          .tiles(params2)(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPlacesV0IndexesIndexNamePlacesPlaceIdKey(
  params: Parameters<typeof client.places.v0.indexes>[0],
  params2: Parameters<ReturnType<typeof client.places.v0.indexes>['places']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'places',
    '/places/v0/indexes/{IndexName}/places/{PlaceId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetPlacesV0IndexesIndexNamePlacesPlaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  params2: Parameters<ReturnType<typeof client.places.v0.indexes>['places']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlacesV0IndexesIndexNamePlacesPlaceIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.places.v0
          .indexes(params)
          .places(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlacesV0IndexesIndexNamePlacesPlaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  params2: Parameters<ReturnType<typeof client.places.v0.indexes>['places']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPlacesV0IndexesIndexNamePlacesPlaceIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.places.v0
          .indexes(params)
          .places(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTrackingV0TrackersTrackerNameListPositionsKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/list-positions', 'POST'] as const
}

export function usePostTrackingV0TrackersTrackerNameListPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNameListPositionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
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
              ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          ['list-positions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeofencingV0ListCollectionsKey() {
  return ['geofencing', '/geofencing/v0/list-collections', 'POST'] as const
}

export function usePostGeofencingV0ListCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[0]
      options?: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencingV0ListCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[0]
        options?: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[0]
            options?: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0['list-collections'].post(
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

export function getPostGeofencingV0CollectionsCollectionNameListGeofencesKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/list-geofences',
    'POST',
  ] as const
}

export function usePostGeofencingV0CollectionsCollectionNameListGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeofencingV0CollectionsCollectionNameListGeofencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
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
              ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.geofencing.v0
          .collections(params)
          ['list-geofences'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataV0ListKeysKey() {
  return ['metadata', '/metadata/v0/list-keys', 'POST'] as const
}

export function usePostMetadataV0ListKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[0]
      options?: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataV0ListKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[0]
        options?: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[0]
            options?: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.v0['list-keys'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMapsV0ListMapsKey() {
  return ['maps', '/maps/v0/list-maps', 'POST'] as const
}

export function usePostMapsV0ListMaps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.maps.v0)['list-maps']['post']>[0]
      options?: Parameters<(typeof client.maps.v0)['list-maps']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMapsV0ListMapsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.maps.v0)['list-maps']['post']>[0]
        options?: Parameters<(typeof client.maps.v0)['list-maps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.maps.v0)['list-maps']['post']>[0]
            options?: Parameters<(typeof client.maps.v0)['list-maps']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.maps.v0['list-maps'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlacesV0ListIndexesKey() {
  return ['places', '/places/v0/list-indexes', 'POST'] as const
}

export function usePostPlacesV0ListIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.places.v0)['list-indexes']['post']>[0]
      options?: Parameters<(typeof client.places.v0)['list-indexes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlacesV0ListIndexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.places.v0)['list-indexes']['post']>[0]
        options?: Parameters<(typeof client.places.v0)['list-indexes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.places.v0)['list-indexes']['post']>[0]
            options?: Parameters<(typeof client.places.v0)['list-indexes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0['list-indexes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoutesV0ListCalculatorsKey() {
  return ['routes', '/routes/v0/list-calculators', 'POST'] as const
}

export function usePostRoutesV0ListCalculators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[0]
      options?: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutesV0ListCalculatorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[0]
        options?: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[0]
            options?: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.routes.v0['list-calculators'].post(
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

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingV0TrackersTrackerNameListConsumersKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/list-consumers', 'POST'] as const
}

export function usePostTrackingV0TrackersTrackerNameListConsumers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0TrackersTrackerNameListConsumersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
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
              ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0
          .trackers(params)
          ['list-consumers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTrackingV0ListTrackersKey() {
  return ['tracking', '/tracking/v0/list-trackers', 'POST'] as const
}

export function usePostTrackingV0ListTrackers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[0]
      options?: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTrackingV0ListTrackersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[0]
        options?: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[0]
            options?: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tracking.v0['list-trackers'].post(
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

export function getPostPlacesV0IndexesIndexNameSearchPositionKey() {
  return ['places', '/places/v0/indexes/{IndexName}/search/position', 'POST'] as const
}

export function usePostPlacesV0IndexesIndexNameSearchPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlacesV0IndexesIndexNameSearchPositionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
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
              ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0
          .indexes(params)
          .search.position.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlacesV0IndexesIndexNameSearchSuggestionsKey() {
  return ['places', '/places/v0/indexes/{IndexName}/search/suggestions', 'POST'] as const
}

export function usePostPlacesV0IndexesIndexNameSearchSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlacesV0IndexesIndexNameSearchSuggestionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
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
              ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0
          .indexes(params)
          .search.suggestions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPlacesV0IndexesIndexNameSearchTextKey() {
  return ['places', '/places/v0/indexes/{IndexName}/search/text', 'POST'] as const
}

export function usePostPlacesV0IndexesIndexNameSearchText<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['text']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPlacesV0IndexesIndexNameSearchTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.places.v0.indexes>['search']['text']['post']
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
              ReturnType<typeof client.places.v0.indexes>['search']['text']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.places.v0.indexes>['search']['text']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.places.v0
          .indexes(params)
          .search.text.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
