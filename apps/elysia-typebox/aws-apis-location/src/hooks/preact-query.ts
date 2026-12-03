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

export function getPostTrackingV0TrackersTrackerNameConsumersMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/consumers', 'POST'] as const
}

export function getPostTrackingV0TrackersTrackerNameConsumersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNameConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        .consumers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0TrackersTrackerNameConsumers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['consumers']['post']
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
  const mutationDefaults = getPostTrackingV0TrackersTrackerNameConsumersMutationOptions<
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

export function getPostTrackingV0TrackersTrackerNameDeletePositionsMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/delete-positions', 'POST'] as const
}

export function getPostTrackingV0TrackersTrackerNameDeletePositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNameDeletePositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        ['delete-positions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0TrackersTrackerNameDeletePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['delete-positions']['post']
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
  const mutationDefaults = getPostTrackingV0TrackersTrackerNameDeletePositionsMutationOptions<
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

export function getPostGeofencingV0CollectionsCollectionNameDeleteGeofencesMutationKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/delete-geofences',
    'POST',
  ] as const
}

export function getPostGeofencingV0CollectionsCollectionNameDeleteGeofencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofencing.v0.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencingV0CollectionsCollectionNameDeleteGeofencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        ['delete-geofences'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencingV0CollectionsCollectionNameDeleteGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['delete-geofences']['post']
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
  const mutationDefaults =
    getPostGeofencingV0CollectionsCollectionNameDeleteGeofencesMutationOptions<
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

export function getPostGeofencingV0CollectionsCollectionNamePositionsMutationKey() {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}/positions', 'POST'] as const
}

export function getPostGeofencingV0CollectionsCollectionNamePositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofencing.v0.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencingV0CollectionsCollectionNamePositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        .positions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencingV0CollectionsCollectionNamePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['positions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['positions']['post']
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
  const mutationDefaults = getPostGeofencingV0CollectionsCollectionNamePositionsMutationOptions<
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

export function getPostTrackingV0TrackersTrackerNameGetPositionsMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/get-positions', 'POST'] as const
}

export function getPostTrackingV0TrackersTrackerNameGetPositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNameGetPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        ['get-positions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0TrackersTrackerNameGetPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['get-positions']['post']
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
  const mutationDefaults = getPostTrackingV0TrackersTrackerNameGetPositionsMutationOptions<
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

export function getPostGeofencingV0CollectionsCollectionNamePutGeofencesMutationKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/put-geofences',
    'POST',
  ] as const
}

export function getPostGeofencingV0CollectionsCollectionNamePutGeofencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofencing.v0.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencingV0CollectionsCollectionNamePutGeofencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        ['put-geofences'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencingV0CollectionsCollectionNamePutGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['put-geofences']['post']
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
  const mutationDefaults = getPostGeofencingV0CollectionsCollectionNamePutGeofencesMutationOptions<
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

export function getPostTrackingV0TrackersTrackerNamePositionsMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/positions', 'POST'] as const
}

export function getPostTrackingV0TrackersTrackerNamePositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNamePositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        .positions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0TrackersTrackerNamePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['positions']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['positions']['post']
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
  const mutationDefaults = getPostTrackingV0TrackersTrackerNamePositionsMutationOptions<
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

export function getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMutationKey() {
  return ['routes', '/routes/v0/calculators/{CalculatorName}/calculate/route', 'POST'] as const
}

export function getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes.v0.calculators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.v0
        .calculators(params)
        .calculate.route.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutesV0CalculatorsCalculatorNameCalculateRoute<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.routes.v0.calculators>['calculate']['route']['post']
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
  const mutationDefaults = getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMutationOptions<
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

export function getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixMutationKey() {
  return [
    'routes',
    '/routes/v0/calculators/{CalculatorName}/calculate/route-matrix',
    'POST',
  ] as const
}

export function getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes.v0.calculators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.v0
        .calculators(params)
        .calculate['route-matrix'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.routes.v0.calculators>['calculate']['route-matrix']['post']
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
  const mutationDefaults =
    getPostRoutesV0CalculatorsCalculatorNameCalculateRouteMatrixMutationOptions<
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

export function getPostGeofencingV0CollectionsMutationKey() {
  return ['geofencing', '/geofencing/v0/collections', 'POST'] as const
}

export function getPostGeofencingV0CollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.geofencing.v0.collections.post>[0]
      options?: Parameters<typeof client.geofencing.v0.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencingV0CollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencingV0Collections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.geofencing.v0.collections.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.geofencing.v0.collections.post>[0]
          options?: Parameters<typeof client.geofencing.v0.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGeofencingV0CollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMetadataV0KeysMutationKey() {
  return ['metadata', '/metadata/v0/keys', 'POST'] as const
}

export function getPostMetadataV0KeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.v0.keys.post>[0]
      options?: Parameters<typeof client.metadata.v0.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataV0KeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v0.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetadataV0Keys<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.metadata.v0.keys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.metadata.v0.keys.post>[0]
          options?: Parameters<typeof client.metadata.v0.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataV0KeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMapsV0MapsMutationKey() {
  return ['maps', '/maps/v0/maps', 'POST'] as const
}

export function getPostMapsV0MapsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.maps.v0.maps.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.maps.v0.maps.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.maps.v0.maps.post>[0]
      options?: Parameters<typeof client.maps.v0.maps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMapsV0MapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maps.v0.maps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMapsV0Maps<
  TError = Exclude<Awaited<ReturnType<typeof client.maps.v0.maps.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.maps.v0.maps.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.maps.v0.maps.post>[0]
          options?: Parameters<typeof client.maps.v0.maps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMapsV0MapsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPlacesV0IndexesMutationKey() {
  return ['places', '/places/v0/indexes', 'POST'] as const
}

export function getPostPlacesV0IndexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.places.v0.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.places.v0.indexes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.places.v0.indexes.post>[0]
      options?: Parameters<typeof client.places.v0.indexes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlacesV0IndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0.indexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlacesV0Indexes<
  TError = Exclude<Awaited<ReturnType<typeof client.places.v0.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.places.v0.indexes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.places.v0.indexes.post>[0]
          options?: Parameters<typeof client.places.v0.indexes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlacesV0IndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutesV0CalculatorsMutationKey() {
  return ['routes', '/routes/v0/calculators', 'POST'] as const
}

export function getPostRoutesV0CalculatorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.routes.v0.calculators.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.routes.v0.calculators.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.routes.v0.calculators.post>[0]
      options?: Parameters<typeof client.routes.v0.calculators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutesV0CalculatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.v0.calculators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutesV0Calculators<
  TError = Exclude<Awaited<ReturnType<typeof client.routes.v0.calculators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.routes.v0.calculators.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.routes.v0.calculators.post>[0]
          options?: Parameters<typeof client.routes.v0.calculators.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoutesV0CalculatorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTrackingV0TrackersMutationKey() {
  return ['tracking', '/tracking/v0/trackers', 'POST'] as const
}

export function getPostTrackingV0TrackersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tracking.v0.trackers.post>[0]
      options?: Parameters<typeof client.tracking.v0.trackers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0.trackers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0Trackers<
  TError = Exclude<Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.tracking.v0.trackers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.tracking.v0.trackers.post>[0]
          options?: Parameters<typeof client.tracking.v0.trackers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrackingV0TrackersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGeofencingV0CollectionsCollectionNameQueryKey(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
) {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}', params] as const
}

export function getGeofencingV0CollectionsCollectionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGeofencingV0CollectionsCollectionNameQueryKey>
  >({
    queryKey: getGeofencingV0CollectionsCollectionNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGeofencingV0CollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeofencingV0CollectionsCollectionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGeofencingV0CollectionsCollectionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGeofencingV0CollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeofencingV0CollectionsCollectionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGeofencingV0CollectionsCollectionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteGeofencingV0CollectionsCollectionNameMutationKey() {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}', 'DELETE'] as const
}

export function getDeleteGeofencingV0CollectionsCollectionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofencing.v0.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGeofencingV0CollectionsCollectionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGeofencingV0CollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGeofencingV0CollectionsCollectionNameMutationOptions<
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

export function getPatchGeofencingV0CollectionsCollectionNameMutationKey() {
  return ['geofencing', '/geofencing/v0/collections/{CollectionName}', 'PATCH'] as const
}

export function getPatchGeofencingV0CollectionsCollectionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofencing.v0.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGeofencingV0CollectionsCollectionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0.collections(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGeofencingV0CollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.geofencing.v0.collections>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.geofencing.v0.collections>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchGeofencingV0CollectionsCollectionNameMutationOptions<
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

export function getMetadataV0KeysKeyNameQueryKey(
  params: Parameters<typeof client.metadata.v0.keys>[0],
) {
  return ['metadata', '/metadata/v0/keys/{KeyName}', params] as const
}

export function getMetadataV0KeysKeyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetadataV0KeysKeyNameQueryKey>
  >({
    queryKey: getMetadataV0KeysKeyNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metadata.v0
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetadataV0KeysKeyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataV0KeysKeyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetadataV0KeysKeyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetadataV0KeysKeyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetadataV0KeysKeyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetadataV0KeysKeyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMetadataV0KeysKeyNameMutationKey() {
  return ['metadata', '/metadata/v0/keys/{KeyName}', 'DELETE'] as const
}

export function getDeleteMetadataV0KeysKeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metadata.v0.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetadataV0KeysKeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v0.keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetadataV0KeysKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMetadataV0KeysKeyNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMetadataV0KeysKeyNameMutationKey() {
  return ['metadata', '/metadata/v0/keys/{KeyName}', 'PATCH'] as const
}

export function getPatchMetadataV0KeysKeyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.metadata.v0.keys>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMetadataV0KeysKeyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v0.keys(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMetadataV0KeysKeyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.metadata.v0.keys>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.metadata.v0.keys>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.metadata.v0.keys>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMetadataV0KeysKeyNameMutationOptions<TError, TOnMutateResult>(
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

export function getMapsV0MapsMapNameQueryKey(params: Parameters<typeof client.maps.v0.maps>[0]) {
  return ['maps', '/maps/v0/maps/{MapName}', params] as const
}

export function getMapsV0MapsMapNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: Parameters<ReturnType<typeof client.maps.v0.maps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsV0MapsMapNameQueryKey>
  >({
    queryKey: getMapsV0MapsMapNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps.v0
        .maps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsV0MapsMapName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMapsV0MapsMapNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMapsV0MapsMapName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMapsV0MapsMapNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMapsV0MapsMapNameMutationKey() {
  return ['maps', '/maps/v0/maps/{MapName}', 'DELETE'] as const
}

export function getDeleteMapsV0MapsMapNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.maps.v0.maps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMapsV0MapsMapNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maps.v0.maps(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMapsV0MapsMapName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.maps.v0.maps>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMapsV0MapsMapNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMapsV0MapsMapNameMutationKey() {
  return ['maps', '/maps/v0/maps/{MapName}', 'PATCH'] as const
}

export function getPatchMapsV0MapsMapNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.maps.v0.maps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMapsV0MapsMapNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maps.v0.maps(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMapsV0MapsMapName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.maps.v0.maps>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMapsV0MapsMapNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlacesV0IndexesIndexNameQueryKey(
  params: Parameters<typeof client.places.v0.indexes>[0],
) {
  return ['places', '/places/v0/indexes/{IndexName}', params] as const
}

export function getPlacesV0IndexesIndexNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: Parameters<ReturnType<typeof client.places.v0.indexes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlacesV0IndexesIndexNameQueryKey>
  >({
    queryKey: getPlacesV0IndexesIndexNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.places.v0
        .indexes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlacesV0IndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlacesV0IndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.places.v0.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlacesV0IndexesIndexNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlacesV0IndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlacesV0IndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.places.v0.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlacesV0IndexesIndexNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePlacesV0IndexesIndexNameMutationKey() {
  return ['places', '/places/v0/indexes/{IndexName}', 'DELETE'] as const
}

export function getDeletePlacesV0IndexesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.places.v0.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePlacesV0IndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0.indexes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePlacesV0IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.places.v0.indexes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePlacesV0IndexesIndexNameMutationOptions<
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

export function getPatchPlacesV0IndexesIndexNameMutationKey() {
  return ['places', '/places/v0/indexes/{IndexName}', 'PATCH'] as const
}

export function getPatchPlacesV0IndexesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.places.v0.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPlacesV0IndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0.indexes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPlacesV0IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.places.v0.indexes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPlacesV0IndexesIndexNameMutationOptions<TError, TOnMutateResult>(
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

export function getRoutesV0CalculatorsCalculatorNameQueryKey(
  params: Parameters<typeof client.routes.v0.calculators>[0],
) {
  return ['routes', '/routes/v0/calculators/{CalculatorName}', params] as const
}

export function getRoutesV0CalculatorsCalculatorNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutesV0CalculatorsCalculatorNameQueryKey>
  >({
    queryKey: getRoutesV0CalculatorsCalculatorNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.routes.v0
        .calculators(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRoutesV0CalculatorsCalculatorName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesV0CalculatorsCalculatorNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoutesV0CalculatorsCalculatorNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoutesV0CalculatorsCalculatorName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesV0CalculatorsCalculatorNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoutesV0CalculatorsCalculatorNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteRoutesV0CalculatorsCalculatorNameMutationKey() {
  return ['routes', '/routes/v0/calculators/{CalculatorName}', 'DELETE'] as const
}

export function getDeleteRoutesV0CalculatorsCalculatorNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes.v0.calculators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoutesV0CalculatorsCalculatorNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.v0.calculators(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoutesV0CalculatorsCalculatorName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoutesV0CalculatorsCalculatorNameMutationOptions<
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

export function getPatchRoutesV0CalculatorsCalculatorNameMutationKey() {
  return ['routes', '/routes/v0/calculators/{CalculatorName}', 'PATCH'] as const
}

export function getPatchRoutesV0CalculatorsCalculatorNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes.v0.calculators>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoutesV0CalculatorsCalculatorNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.v0.calculators(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchRoutesV0CalculatorsCalculatorName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes.v0.calculators>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes.v0.calculators>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.routes.v0.calculators>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchRoutesV0CalculatorsCalculatorNameMutationOptions<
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

export function getTrackingV0TrackersTrackerNameQueryKey(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
) {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}', params] as const
}

export function getTrackingV0TrackersTrackerNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrackingV0TrackersTrackerNameQueryKey>
  >({
    queryKey: getTrackingV0TrackersTrackerNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingV0TrackersTrackerName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingV0TrackersTrackerNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrackingV0TrackersTrackerNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrackingV0TrackersTrackerName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrackingV0TrackersTrackerNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrackingV0TrackersTrackerNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteTrackingV0TrackersTrackerNameMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}', 'DELETE'] as const
}

export function getDeleteTrackingV0TrackersTrackerNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTrackingV0TrackersTrackerNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0.trackers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTrackingV0TrackersTrackerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTrackingV0TrackersTrackerNameMutationOptions<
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

export function getPatchTrackingV0TrackersTrackerNameMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}', 'PATCH'] as const
}

export function getPatchTrackingV0TrackersTrackerNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTrackingV0TrackersTrackerNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0.trackers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTrackingV0TrackersTrackerName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.tracking.v0.trackers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTrackingV0TrackersTrackerNameMutationOptions<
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

export function getDeleteTrackingV0TrackersTrackerNameConsumersConsumerArnMutationKey() {
  return [
    'tracking',
    '/tracking/v0/trackers/{TrackerName}/consumers/{ConsumerArn}',
    'DELETE',
  ] as const
}

export function getDeleteTrackingV0TrackersTrackerNameConsumersConsumerArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTrackingV0TrackersTrackerNameConsumersConsumerArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        .consumers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTrackingV0TrackersTrackerNameConsumersConsumerArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['consumers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['consumers']>['delete']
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
  const mutationDefaults =
    getDeleteTrackingV0TrackersTrackerNameConsumersConsumerArnMutationOptions<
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

export function getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryKey(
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

export function getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tracking.v0.trackers>['devices']
        >['positions']['latest']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.tracking.v0.trackers>['devices']
    >['positions']['latest']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryKey>
  >({
    queryKey: getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        .devices(params2)
        .positions.latest.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tracking.v0.trackers>['devices']
        >['positions']['latest']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.tracking.v0.trackers>['devices']
      >['positions']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.tracking.v0.trackers>['devices']
        >['positions']['latest']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.tracking.v0.trackers>['devices']
      >['positions']['latest']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTrackingV0TrackersTrackerNameDevicesDeviceIdPositionsLatestQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsMutationKey() {
  return [
    'tracking',
    '/tracking/v0/trackers/{TrackerName}/devices/{DeviceId}/list-positions',
    'POST',
  ] as const
}

export function getPostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['devices']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        .devices(params2)
        ['list-positions'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  params2: Parameters<ReturnType<typeof client.tracking.v0.trackers>['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostTrackingV0TrackersTrackerNameDevicesDeviceIdListPositionsMutationOptions<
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

export function getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryKey(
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

export function getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryKey>
  >({
    queryKey: getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        .geofences(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGeofencingV0CollectionsCollectionNameGeofencesGeofenceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGeofencingV0CollectionsCollectionNameGeofencesGeofenceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdMutationKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/geofences/{GeofenceId}',
    'PUT',
  ] as const
}

export function getPutGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  params2: Parameters<ReturnType<typeof client.geofencing.v0.collections>['geofences']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        .geofences(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  params2: Parameters<ReturnType<typeof client.geofencing.v0.collections>['geofences']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.geofencing.v0.collections>['geofences']>['put']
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
  const mutationDefaults =
    getPutGeofencingV0CollectionsCollectionNameGeofencesGeofenceIdMutationOptions<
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

export function getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryKey(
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

export function getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']>
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryKey>
  >({
    queryKey: getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps.v0
        .maps(params)
        .glyphs(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryOptions<TData, TError>(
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

export function useSuspenseMapsV0MapsMapNameGlyphsFontStackFontUnicodeRange<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['glyphs']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMapsV0MapsMapNameGlyphsFontStackFontUnicodeRangeQueryOptions<TData, TError>(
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

export function getMapsV0MapsMapNameSpritesFileNameQueryKey(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['sprites']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maps', '/maps/v0/maps/{MapName}/sprites/{FileName}', params, params2, keyArgs] as const
}

export function getMapsV0MapsMapNameSpritesFileNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  params2: Parameters<ReturnType<typeof client.maps.v0.maps>['sprites']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsV0MapsMapNameSpritesFileNameQueryKey>
  >({
    queryKey: getMapsV0MapsMapNameSpritesFileNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps.v0
        .maps(params)
        .sprites(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsV0MapsMapNameSpritesFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameSpritesFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMapsV0MapsMapNameSpritesFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMapsV0MapsMapNameSpritesFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameSpritesFileNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.maps.v0.maps>['sprites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMapsV0MapsMapNameSpritesFileNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMapsV0MapsMapNameStyleDescriptorQueryKey(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['maps', '/maps/v0/maps/{MapName}/style-descriptor', params, keyArgs] as const
}

export function getMapsV0MapsMapNameStyleDescriptorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsV0MapsMapNameStyleDescriptorQueryKey>
  >({
    queryKey: getMapsV0MapsMapNameStyleDescriptorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps.v0
        .maps(params)
        ['style-descriptor'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsV0MapsMapNameStyleDescriptor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameStyleDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMapsV0MapsMapNameStyleDescriptorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMapsV0MapsMapNameStyleDescriptor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.maps.v0.maps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameStyleDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.maps.v0.maps>['style-descriptor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMapsV0MapsMapNameStyleDescriptorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMapsV0MapsMapNameTilesZXYQueryKey(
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

export function getMapsV0MapsMapNameTilesZXYQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMapsV0MapsMapNameTilesZXYQueryKey>
  >({
    queryKey: getMapsV0MapsMapNameTilesZXYQueryKey(params, params2, params3, params4, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.maps.v0
        .maps(params)
        .tiles(params2)(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMapsV0MapsMapNameTilesZXY<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameTilesZXYQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMapsV0MapsMapNameTilesZXYQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMapsV0MapsMapNameTilesZXY<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getMapsV0MapsMapNameTilesZXYQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.maps.v0.maps>['tiles']>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMapsV0MapsMapNameTilesZXYQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPlacesV0IndexesIndexNamePlacesPlaceIdQueryKey(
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

export function getPlacesV0IndexesIndexNamePlacesPlaceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  params2: Parameters<ReturnType<typeof client.places.v0.indexes>['places']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPlacesV0IndexesIndexNamePlacesPlaceIdQueryKey>
  >({
    queryKey: getPlacesV0IndexesIndexNamePlacesPlaceIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.places.v0
        .indexes(params)
        .places(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePlacesV0IndexesIndexNamePlacesPlaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlacesV0IndexesIndexNamePlacesPlaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPlacesV0IndexesIndexNamePlacesPlaceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePlacesV0IndexesIndexNamePlacesPlaceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPlacesV0IndexesIndexNamePlacesPlaceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['places']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPlacesV0IndexesIndexNamePlacesPlaceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTrackingV0TrackersTrackerNameListPositionsMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/list-positions', 'POST'] as const
}

export function getPostTrackingV0TrackersTrackerNameListPositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNameListPositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        ['list-positions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0TrackersTrackerNameListPositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['list-positions']['post']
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
  const mutationDefaults = getPostTrackingV0TrackersTrackerNameListPositionsMutationOptions<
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

export function getPostGeofencingV0ListCollectionsMutationKey() {
  return ['geofencing', '/geofencing/v0/list-collections', 'POST'] as const
}

export function getPostGeofencingV0ListCollectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[0]
      options?: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencingV0ListCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0['list-collections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencingV0ListCollections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.geofencing.v0)['list-collections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[0]
          options?: Parameters<(typeof client.geofencing.v0)['list-collections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGeofencingV0ListCollectionsMutationOptions<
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

export function getPostGeofencingV0CollectionsCollectionNameListGeofencesMutationKey() {
  return [
    'geofencing',
    '/geofencing/v0/collections/{CollectionName}/list-geofences',
    'POST',
  ] as const
}

export function getPostGeofencingV0CollectionsCollectionNameListGeofencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.geofencing.v0.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeofencingV0CollectionsCollectionNameListGeofencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geofencing.v0
        .collections(params)
        ['list-geofences'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeofencingV0CollectionsCollectionNameListGeofences<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.geofencing.v0.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.geofencing.v0.collections>['list-geofences']['post']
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
  const mutationDefaults = getPostGeofencingV0CollectionsCollectionNameListGeofencesMutationOptions<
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

export function getPostMetadataV0ListKeysMutationKey() {
  return ['metadata', '/metadata/v0/list-keys', 'POST'] as const
}

export function getPostMetadataV0ListKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[0]
      options?: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataV0ListKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.v0['list-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetadataV0ListKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.metadata.v0)['list-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[0]
          options?: Parameters<(typeof client.metadata.v0)['list-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetadataV0ListKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMapsV0ListMapsMutationKey() {
  return ['maps', '/maps/v0/list-maps', 'POST'] as const
}

export function getPostMapsV0ListMapsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.maps.v0)['list-maps']['post']>[0]
      options?: Parameters<(typeof client.maps.v0)['list-maps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMapsV0ListMapsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.maps.v0['list-maps'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMapsV0ListMaps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.maps.v0)['list-maps']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.maps.v0)['list-maps']['post']>[0]
          options?: Parameters<(typeof client.maps.v0)['list-maps']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMapsV0ListMapsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPlacesV0ListIndexesMutationKey() {
  return ['places', '/places/v0/list-indexes', 'POST'] as const
}

export function getPostPlacesV0ListIndexesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.places.v0)['list-indexes']['post']>[0]
      options?: Parameters<(typeof client.places.v0)['list-indexes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlacesV0ListIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0['list-indexes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlacesV0ListIndexes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.places.v0)['list-indexes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.places.v0)['list-indexes']['post']>[0]
          options?: Parameters<(typeof client.places.v0)['list-indexes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPlacesV0ListIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRoutesV0ListCalculatorsMutationKey() {
  return ['routes', '/routes/v0/list-calculators', 'POST'] as const
}

export function getPostRoutesV0ListCalculatorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[0]
      options?: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutesV0ListCalculatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes.v0['list-calculators'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRoutesV0ListCalculators<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.routes.v0)['list-calculators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[0]
          options?: Parameters<(typeof client.routes.v0)['list-calculators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRoutesV0ListCalculatorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTrackingV0TrackersTrackerNameListConsumersMutationKey() {
  return ['tracking', '/tracking/v0/trackers/{TrackerName}/list-consumers', 'POST'] as const
}

export function getPostTrackingV0TrackersTrackerNameListConsumersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tracking.v0.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0TrackersTrackerNameListConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0
        .trackers(params)
        ['list-consumers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0TrackersTrackerNameListConsumers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tracking.v0.trackers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.tracking.v0.trackers>['list-consumers']['post']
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
  const mutationDefaults = getPostTrackingV0TrackersTrackerNameListConsumersMutationOptions<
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

export function getPostTrackingV0ListTrackersMutationKey() {
  return ['tracking', '/tracking/v0/list-trackers', 'POST'] as const
}

export function getPostTrackingV0ListTrackersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[0]
      options?: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTrackingV0ListTrackersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tracking.v0['list-trackers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTrackingV0ListTrackers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.tracking.v0)['list-trackers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[0]
          options?: Parameters<(typeof client.tracking.v0)['list-trackers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTrackingV0ListTrackersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPlacesV0IndexesIndexNameSearchPositionMutationKey() {
  return ['places', '/places/v0/indexes/{IndexName}/search/position', 'POST'] as const
}

export function getPostPlacesV0IndexesIndexNameSearchPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.places.v0.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlacesV0IndexesIndexNameSearchPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0
        .indexes(params)
        .search.position.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlacesV0IndexesIndexNameSearchPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['position']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.places.v0.indexes>['search']['position']['post']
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
  const mutationDefaults = getPostPlacesV0IndexesIndexNameSearchPositionMutationOptions<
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

export function getPostPlacesV0IndexesIndexNameSearchSuggestionsMutationKey() {
  return ['places', '/places/v0/indexes/{IndexName}/search/suggestions', 'POST'] as const
}

export function getPostPlacesV0IndexesIndexNameSearchSuggestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.places.v0.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlacesV0IndexesIndexNameSearchSuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0
        .indexes(params)
        .search.suggestions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlacesV0IndexesIndexNameSearchSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.places.v0.indexes>['search']['suggestions']['post']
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
  const mutationDefaults = getPostPlacesV0IndexesIndexNameSearchSuggestionsMutationOptions<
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

export function getPostPlacesV0IndexesIndexNameSearchTextMutationKey() {
  return ['places', '/places/v0/indexes/{IndexName}/search/text', 'POST'] as const
}

export function getPostPlacesV0IndexesIndexNameSearchTextMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.places.v0.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>[0]
      options?: Parameters<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPlacesV0IndexesIndexNameSearchTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.places.v0.indexes(params).search.text.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPlacesV0IndexesIndexNameSearchText<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.places.v0.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.places.v0.indexes>['search']['text']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.places.v0.indexes>['search']['text']['post']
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
  const mutationDefaults = getPostPlacesV0IndexesIndexNameSearchTextMutationOptions<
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
