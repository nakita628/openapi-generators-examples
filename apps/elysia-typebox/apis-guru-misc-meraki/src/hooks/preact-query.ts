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

export function getDevicesKey() {
  return ['devices'] as const
}

export function getNetworksKey() {
  return ['networks'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getDevicesSerialCameraAnalyticsLiveQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/analytics/live', params] as const
}

export function getDevicesSerialCameraAnalyticsLiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraAnalyticsLiveQueryKey>
  >({
    queryKey: getDevicesSerialCameraAnalyticsLiveQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.analytics.live.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraAnalyticsLive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraAnalyticsLiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraAnalyticsLive<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsLiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraAnalyticsLiveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesSerialCameraAnalyticsOverviewQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/camera/analytics/overview', params, keyArgs] as const
}

export function getDevicesSerialCameraAnalyticsOverviewQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraAnalyticsOverviewQueryKey>
  >({
    queryKey: getDevicesSerialCameraAnalyticsOverviewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.analytics.overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraAnalyticsOverview<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraAnalyticsOverviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraAnalyticsOverview<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraAnalyticsOverviewQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesSerialCameraAnalyticsRecentQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/camera/analytics/recent', params, keyArgs] as const
}

export function getDevicesSerialCameraAnalyticsRecentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraAnalyticsRecentQueryKey>
  >({
    queryKey: getDevicesSerialCameraAnalyticsRecentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.analytics.recent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraAnalyticsRecent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraAnalyticsRecentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraAnalyticsRecent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsRecentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraAnalyticsRecentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesSerialCameraAnalyticsZonesQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/analytics/zones', params] as const
}

export function getDevicesSerialCameraAnalyticsZonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraAnalyticsZonesQueryKey>
  >({
    queryKey: getDevicesSerialCameraAnalyticsZonesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.analytics.zones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraAnalyticsZones<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraAnalyticsZonesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraAnalyticsZones<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsZonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraAnalyticsZonesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'devices',
    '/devices/{serial}/camera/analytics/zones/{zoneId}/history',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['analytics']['zones']
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['analytics']['zones']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']>['history']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['analytics']['zones']
          >['history']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey>
  >({
    queryKey: getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.analytics.zones(params2)
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraAnalyticsZonesZoneIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['analytics']['zones']
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['analytics']['zones']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.devices>['camera']['analytics']['zones']
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.devices>['camera']['analytics']['zones']
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraAnalyticsZonesZoneIdHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['analytics']['zones']
        >['history']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['analytics']['zones']
        >['history']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.devices>['camera']['analytics']['zones']
              >['history']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.devices>['camera']['analytics']['zones']
      >['history']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesSerialCameraQualityAndRetentionSettingsQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/qualityAndRetentionSettings', params] as const
}

export function getDevicesSerialCameraQualityAndRetentionSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraQualityAndRetentionSettingsQueryKey>
  >({
    queryKey: getDevicesSerialCameraQualityAndRetentionSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.qualityAndRetentionSettings.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraQualityAndRetentionSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraQualityAndRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraQualityAndRetentionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraQualityAndRetentionSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraQualityAndRetentionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraQualityAndRetentionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDevicesSerialCameraQualityAndRetentionSettingsMutationKey() {
  return ['devices', '/devices/{serial}/camera/qualityAndRetentionSettings', 'PUT'] as const
}

export function getPutDevicesSerialCameraQualityAndRetentionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesSerialCameraQualityAndRetentionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .devices(params)
        .camera.qualityAndRetentionSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesSerialCameraQualityAndRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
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
  const mutationDefaults = getPutDevicesSerialCameraQualityAndRetentionSettingsMutationOptions<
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

export function getDevicesSerialCameraVideoSettingsQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/video/settings', params] as const
}

export function getDevicesSerialCameraVideoSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCameraVideoSettingsQueryKey>
  >({
    queryKey: getDevicesSerialCameraVideoSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .camera.video.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCameraVideoSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraVideoSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCameraVideoSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCameraVideoSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCameraVideoSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCameraVideoSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDevicesSerialCameraVideoSettingsMutationKey() {
  return ['devices', '/devices/{serial}/camera/video/settings', 'PUT'] as const
}

export function getPutDevicesSerialCameraVideoSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.devices>['camera']['video']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesSerialCameraVideoSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).camera.video.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesSerialCameraVideoSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.devices>['camera']['video']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.devices>['camera']['video']['settings']['put']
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
  const mutationDefaults = getPutDevicesSerialCameraVideoSettingsMutationOptions<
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

export function getDevicesSerialCellularGatewaySettingsQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/cellularGateway/settings', params] as const
}

export function getDevicesSerialCellularGatewaySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCellularGatewaySettingsQueryKey>
  >({
    queryKey: getDevicesSerialCellularGatewaySettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .cellularGateway.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCellularGatewaySettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCellularGatewaySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCellularGatewaySettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCellularGatewaySettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCellularGatewaySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCellularGatewaySettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDevicesSerialCellularGatewaySettingsMutationKey() {
  return ['devices', '/devices/{serial}/cellularGateway/settings', 'PUT'] as const
}

export function getPutDevicesSerialCellularGatewaySettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesSerialCellularGatewaySettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .devices(params)
        .cellularGateway.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesSerialCellularGatewaySettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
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
  const mutationDefaults = getPutDevicesSerialCellularGatewaySettingsMutationOptions<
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

export function getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return [
    'devices',
    '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    params,
  ] as const
}

export function getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['cellularGateway']['settings']['portForwardingRules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.devices
          >['cellularGateway']['settings']['portForwardingRules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey>
  >({
    queryKey: getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .cellularGateway.settings.portForwardingRules.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialCellularGatewaySettingsPortForwardingRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.devices
              >['cellularGateway']['settings']['portForwardingRules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['cellularGateway']['settings']['portForwardingRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialCellularGatewaySettingsPortForwardingRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.devices
              >['cellularGateway']['settings']['portForwardingRules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['cellularGateway']['settings']['portForwardingRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDevicesSerialCellularGatewaySettingsPortForwardingRulesMutationKey() {
  return [
    'devices',
    '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    'PUT',
  ] as const
}

export function getPutDevicesSerialCellularGatewaySettingsPortForwardingRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.devices
          >['cellularGateway']['settings']['portForwardingRules']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesSerialCellularGatewaySettingsPortForwardingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .devices(params)
        .cellularGateway.settings.portForwardingRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesSerialCellularGatewaySettingsPortForwardingRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.devices
        >['cellularGateway']['settings']['portForwardingRules']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.devices
              >['cellularGateway']['settings']['portForwardingRules']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.devices
            >['cellularGateway']['settings']['portForwardingRules']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.devices
            >['cellularGateway']['settings']['portForwardingRules']['put']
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
    getPutDevicesSerialCellularGatewaySettingsPortForwardingRulesMutationOptions<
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

export function getDevicesSerialClientsQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/clients', params, keyArgs] as const
}

export function getDevicesSerialClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialClientsQueryKey>
  >({
    queryKey: getDevicesSerialClientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDevicesSerialSwitchPortsCycleMutationKey() {
  return ['devices', '/devices/{serial}/switch/ports/cycle', 'POST'] as const
}

export function getPostDevicesSerialSwitchPortsCycleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesSerialSwitchPortsCycleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).switch.ports.cycle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicesSerialSwitchPortsCycle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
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
  const mutationDefaults = getPostDevicesSerialSwitchPortsCycleMutationOptions<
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

export function getDevicesSerialSwitchPortStatusesQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/switchPortStatuses', params, keyArgs] as const
}

export function getDevicesSerialSwitchPortStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialSwitchPortStatusesQueryKey>
  >({
    queryKey: getDevicesSerialSwitchPortStatusesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .switchPortStatuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialSwitchPortStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialSwitchPortStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialSwitchPortStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialSwitchPortStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialSwitchPortStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialSwitchPortStatusesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesSerialSwitchPortStatusesPacketsQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/switchPortStatuses/packets', params, keyArgs] as const
}

export function getDevicesSerialSwitchPortStatusesPacketsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesSerialSwitchPortStatusesPacketsQueryKey>
  >({
    queryKey: getDevicesSerialSwitchPortStatusesPacketsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .switchPortStatuses.packets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesSerialSwitchPortStatusesPackets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialSwitchPortStatusesPacketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesSerialSwitchPortStatusesPacketsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesSerialSwitchPortStatusesPackets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesSerialSwitchPortStatusesPacketsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesSerialSwitchPortStatusesPacketsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDevicesSerialWirelessBluetoothSettingsMutationKey() {
  return ['devices', '/devices/{serial}/wireless/bluetooth/settings', 'PUT'] as const
}

export function getPutDevicesSerialWirelessBluetoothSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesSerialWirelessBluetoothSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .devices(params)
        .wireless.bluetooth.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesSerialWirelessBluetoothSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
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
  const mutationDefaults = getPutDevicesSerialWirelessBluetoothSettingsMutationOptions<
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

export function getNetworksNetworkIdQueryKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}', params] as const
}

export function getNetworksNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNetworksNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNetworksNetworkIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutNetworksNetworkIdMutationKey() {
  return ['networks', '/networks/{networkId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNetworksNetworkIdMutationKey() {
  return ['networks', '/networks/{networkId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.networks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.networks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworksNetworkIdMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdAccessPoliciesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/accessPolicies', params] as const
}

export function getNetworksNetworkIdAccessPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['accessPolicies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdAccessPoliciesQueryKey>
  >({
    queryKey: getNetworksNetworkIdAccessPoliciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .accessPolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAccessPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['accessPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdAccessPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdAccessPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAccessPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['accessPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdAccessPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdAirMarshalQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/airMarshal', params, keyArgs] as const
}

export function getNetworksNetworkIdAirMarshalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdAirMarshalQueryKey>
  >({
    queryKey: getNetworksNetworkIdAirMarshalQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .airMarshal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdAirMarshal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAirMarshalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdAirMarshalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdAirMarshal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAirMarshalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdAirMarshalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdAlertSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/alertSettings', params] as const
}

export function getNetworksNetworkIdAlertSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdAlertSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdAlertSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .alertSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdAlertSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAlertSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdAlertSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdAlertSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAlertSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdAlertSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdAlertSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/alertSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdAlertSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdAlertSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).alertSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdAlertSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdAlertSettingsMutationOptions<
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

export function getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    params,
  ] as const
}

export function getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .appliance.firewall.inboundFirewallRules.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdApplianceFirewallInboundFirewallRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.networks
              >['appliance']['firewall']['inboundFirewallRules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdApplianceFirewallInboundFirewallRules<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.networks
              >['appliance']['firewall']['inboundFirewallRules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdApplianceFirewallInboundFirewallRulesMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    'PUT',
  ] as const
}

export function getPutNetworksNetworkIdApplianceFirewallInboundFirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdApplianceFirewallInboundFirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .appliance.firewall.inboundFirewallRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdApplianceFirewallInboundFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.networks
              >['appliance']['firewall']['inboundFirewallRules']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.networks
            >['appliance']['firewall']['inboundFirewallRules']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.networks
            >['appliance']['firewall']['inboundFirewallRules']['put']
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
    getPutNetworksNetworkIdApplianceFirewallInboundFirewallRulesMutationOptions<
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

export function getNetworksNetworkIdAppliancePortsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/appliancePorts', params] as const
}

export function getNetworksNetworkIdAppliancePortsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['appliancePorts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdAppliancePortsQueryKey>
  >({
    queryKey: getNetworksNetworkIdAppliancePortsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .appliancePorts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdAppliancePorts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAppliancePortsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['appliancePorts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdAppliancePortsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdAppliancePorts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAppliancePortsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['appliancePorts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdAppliancePortsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/appliancePorts/{appliancePortId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdAppliancePortsAppliancePortIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .appliancePorts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdAppliancePortsAppliancePortId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdAppliancePortsAppliancePortIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdAppliancePortsAppliancePortId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdAppliancePortsAppliancePortIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdAppliancePortsAppliancePortIdMutationKey() {
  return ['networks', '/networks/{networkId}/appliancePorts/{appliancePortId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdAppliancePortsAppliancePortIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdAppliancePortsAppliancePortIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .appliancePorts(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdAppliancePortsAppliancePortId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdAppliancePortsAppliancePortIdMutationOptions<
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

export function getPostNetworksNetworkIdBindMutationKey() {
  return ['networks', '/networks/{networkId}/bind', 'POST'] as const
}

export function getPostNetworksNetworkIdBindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['bind']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['bind']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdBindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).bind.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdBind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['bind']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['bind']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdBindMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdBluetoothClientsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/bluetoothClients', params, keyArgs] as const
}

export function getNetworksNetworkIdBluetoothClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdBluetoothClientsQueryKey>
  >({
    queryKey: getNetworksNetworkIdBluetoothClientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .bluetoothClients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdBluetoothClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdBluetoothClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdBluetoothClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdBluetoothClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdBluetoothClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdBluetoothClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/bluetoothClients/{bluetoothClientId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .bluetoothClients(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdBluetoothClientsBluetoothClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdBluetoothClientsBluetoothClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdBluetoothSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/bluetoothSettings', params] as const
}

export function getNetworksNetworkIdBluetoothSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdBluetoothSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdBluetoothSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .bluetoothSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdBluetoothSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdBluetoothSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdBluetoothSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdBluetoothSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdBluetoothSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdBluetoothSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdBluetoothSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/bluetoothSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdBluetoothSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdBluetoothSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).bluetoothSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdBluetoothSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdBluetoothSettingsMutationOptions<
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

export function getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/camera/qualityRetentionProfiles', params] as const
}

export function getNetworksNetworkIdCameraQualityRetentionProfilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey>
  >({
    queryKey: getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .camera.qualityRetentionProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdCameraQualityRetentionProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdCameraQualityRetentionProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdCameraQualityRetentionProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdCameraQualityRetentionProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdCameraQualityRetentionProfilesMutationKey() {
  return ['networks', '/networks/{networkId}/camera/qualityRetentionProfiles', 'POST'] as const
}

export function getPostNetworksNetworkIdCameraQualityRetentionProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdCameraQualityRetentionProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .camera.qualityRetentionProfiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdCameraQualityRetentionProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdCameraQualityRetentionProfilesMutationOptions<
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

export function getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey
    >
  >({
    queryKey: getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .camera.qualityRetentionProfiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    'PUT',
  ] as const
}

export function getPutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .camera.qualityRetentionProfiles(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
            >['put']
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
    getPutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationOptions<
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

export function getDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    'DELETE',
  ] as const
}

export function getDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .camera.qualityRetentionProfiles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
            >['delete']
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
    getDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdMutationOptions<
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

export function getNetworksNetworkIdCameraSchedulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/camera/schedules', params] as const
}

export function getNetworksNetworkIdCameraSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['camera']['schedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdCameraSchedulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdCameraSchedulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .camera.schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdCameraSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCameraSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['camera']['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdCameraSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdCameraSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCameraSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['camera']['schedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdCameraSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdCamerasSerialSnapshotMutationKey() {
  return ['networks', '/networks/{networkId}/cameras/{serial}/snapshot', 'POST'] as const
}

export function getPostNetworksNetworkIdCamerasSerialSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdCamerasSerialSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .cameras(params2)
        .snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdCamerasSerialSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdCamerasSerialSnapshotMutationOptions<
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

export function getNetworksNetworkIdCamerasSerialVideoLinkQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/cameras/{serial}/videoLink',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdCamerasSerialVideoLinkQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdCamerasSerialVideoLinkQueryKey>
  >({
    queryKey: getNetworksNetworkIdCamerasSerialVideoLinkQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .cameras(params2)
        .videoLink.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdCamerasSerialVideoLink<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCamerasSerialVideoLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdCamerasSerialVideoLinkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdCamerasSerialVideoLink<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCamerasSerialVideoLinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdCamerasSerialVideoLinkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdCellularFirewallRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/cellularFirewallRules', params] as const
}

export function getNetworksNetworkIdCellularFirewallRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdCellularFirewallRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdCellularFirewallRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .cellularFirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdCellularFirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCellularFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdCellularFirewallRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdCellularFirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdCellularFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdCellularFirewallRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdCellularFirewallRulesMutationKey() {
  return ['networks', '/networks/{networkId}/cellularFirewallRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdCellularFirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdCellularFirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).cellularFirewallRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdCellularFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['cellularFirewallRules']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdCellularFirewallRulesMutationOptions<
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

export function getNetworksNetworkIdClientsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients', params, keyArgs] as const
}

export function getNetworksNetworkIdClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClients<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsConnectionStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients/connectionStats', params, keyArgs] as const
}

export function getNetworksNetworkIdClientsConnectionStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsConnectionStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsConnectionStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients.connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsConnectionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsConnectionStatsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsConnectionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsConnectionStatsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsLatencyStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients/latencyStats', params, keyArgs] as const
}

export function getNetworksNetworkIdClientsLatencyStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsLatencyStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsLatencyStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients.latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsLatencyStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsLatencyStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsLatencyStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsLatencyStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdClientsProvisionMutationKey() {
  return ['networks', '/networks/{networkId}/clients/provision', 'POST'] as const
}

export function getPostNetworksNetworkIdClientsProvisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdClientsProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).clients.provision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdClientsProvision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['clients']['provision']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdClientsProvisionMutationOptions<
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

export function getNetworksNetworkIdClientsClientIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return ['networks', '/networks/{networkId}/clients/{clientId}', params, params2] as const
}

export function getNetworksNetworkIdClientsClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/connectionStats',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdConnectionStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdConnectionStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdConnectionStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdConnectionStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdConnectionStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdEventsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/events',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdEventsQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/latencyHistory',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdLatencyHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .latencyHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdLatencyHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdLatencyHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdLatencyHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdLatencyHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/latencyStats',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdLatencyStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdLatencyStats<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdLatencyStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdLatencyStats<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdLatencyStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdPolicyQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return ['networks', '/networks/{networkId}/clients/{clientId}/policy', params, params2] as const
}

export function getNetworksNetworkIdClientsClientIdPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdPolicyQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdPolicyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdPolicyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdClientsClientIdPolicyMutationKey() {
  return ['networks', '/networks/{networkId}/clients/{clientId}/policy', 'PUT'] as const
}

export function getPutNetworksNetworkIdClientsClientIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdClientsClientIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdClientsClientIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdClientsClientIdPolicyMutationOptions<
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

export function getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/splashAuthorizationStatus',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['splashAuthorizationStatus']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.networks>['clients']
          >['splashAuthorizationStatus']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .splashAuthorizationStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdSplashAuthorizationStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['clients']
              >['splashAuthorizationStatus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['splashAuthorizationStatus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdSplashAuthorizationStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['clients']
              >['splashAuthorizationStatus']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['splashAuthorizationStatus']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdClientsClientIdSplashAuthorizationStatusMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/splashAuthorizationStatus',
    'PUT',
  ] as const
}

export function getPutNetworksNetworkIdClientsClientIdSplashAuthorizationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.networks>['clients']
          >['splashAuthorizationStatus']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdClientsClientIdSplashAuthorizationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .splashAuthorizationStatus.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdClientsClientIdSplashAuthorizationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.networks>['clients']
        >['splashAuthorizationStatus']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['clients']
              >['splashAuthorizationStatus']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['clients']
            >['splashAuthorizationStatus']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['clients']
            >['splashAuthorizationStatus']['put']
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
    getPutNetworksNetworkIdClientsClientIdSplashAuthorizationStatusMutationOptions<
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

export function getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/usageHistory',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdUsageHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey>
  >({
    queryKey: getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .clients(params2)
        .usageHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdClientsClientIdUsageHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdClientsClientIdUsageHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdClientsClientIdUsageHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdClientsClientIdUsageHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdConnectionStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/connectionStats', params, keyArgs] as const
}

export function getNetworksNetworkIdConnectionStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdConnectionStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdConnectionStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdConnectionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdConnectionStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdConnectionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdConnectionStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdContentFilteringQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/contentFiltering', params] as const
}

export function getNetworksNetworkIdContentFilteringQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdContentFilteringQueryKey>
  >({
    queryKey: getNetworksNetworkIdContentFilteringQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .contentFiltering.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdContentFiltering<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdContentFilteringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdContentFilteringQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdContentFiltering<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdContentFilteringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdContentFilteringQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdContentFilteringMutationKey() {
  return ['networks', '/networks/{networkId}/contentFiltering', 'PUT'] as const
}

export function getPutNetworksNetworkIdContentFilteringMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdContentFilteringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).contentFiltering.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdContentFiltering<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdContentFilteringMutationOptions<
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

export function getNetworksNetworkIdContentFilteringCategoriesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/contentFiltering/categories', params] as const
}

export function getNetworksNetworkIdContentFilteringCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdContentFilteringCategoriesQueryKey>
  >({
    queryKey: getNetworksNetworkIdContentFilteringCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .contentFiltering.categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdContentFilteringCategories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdContentFilteringCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdContentFilteringCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdContentFilteringCategories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdContentFilteringCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdContentFilteringCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesQueryKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}/devices', params] as const
}

export function getNetworksNetworkIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdDevicesClaimMutationKey() {
  return ['networks', '/networks/{networkId}/devices/claim', 'POST'] as const
}

export function getPostNetworksNetworkIdDevicesClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdDevicesClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).devices.claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdDevicesClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdDevicesClaimMutationOptions<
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

export function getNetworksNetworkIdDevicesConnectionStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/devices/connectionStats', params, keyArgs] as const
}

export function getNetworksNetworkIdDevicesConnectionStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesConnectionStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesConnectionStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices.connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesConnectionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesConnectionStatsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesConnectionStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesConnectionStatsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesLatencyStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/devices/latencyStats', params, keyArgs] as const
}

export function getNetworksNetworkIdDevicesLatencyStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesLatencyStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesLatencyStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices.latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesLatencyStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesLatencyStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesLatencyStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesLatencyStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return ['networks', '/networks/{networkId}/devices/{serial}', params, params2] as const
}

export function getNetworksNetworkIdDevicesSerialQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerial<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdDevicesSerialMutationKey() {
  return ['networks', '/networks/{networkId}/devices/{serial}', 'PUT'] as const
}

export function getPutNetworksNetworkIdDevicesSerialMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdDevicesSerialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).devices(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdDevicesSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdDevicesSerialMutationOptions<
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

export function getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/connectionStats',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialConnectionStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerialConnectionStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialConnectionStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerialConnectionStats<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialConnectionStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/latencyStats',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialLatencyStatsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerialLatencyStats<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialLatencyStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerialLatencyStats<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialLatencyStatsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/lossAndLatencyHistory',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .lossAndLatencyHistory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerialLossAndLatencyHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['devices']
              >['lossAndLatencyHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerialLossAndLatencyHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['devices']
              >['lossAndLatencyHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialPerformanceQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/performance',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialPerformanceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialPerformanceQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialPerformanceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .performance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerialPerformance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialPerformanceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerialPerformance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialPerformanceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdDevicesSerialRebootMutationKey() {
  return ['networks', '/networks/{networkId}/devices/{serial}/reboot', 'POST'] as const
}

export function getPostNetworksNetworkIdDevicesSerialRebootMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdDevicesSerialRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .reboot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdDevicesSerialReboot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdDevicesSerialRebootMutationOptions<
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

export function getPostNetworksNetworkIdDevicesSerialRemoveMutationKey() {
  return ['networks', '/networks/{networkId}/devices/{serial}/remove', 'POST'] as const
}

export function getPostNetworksNetworkIdDevicesSerialRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdDevicesSerialRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdDevicesSerialRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdDevicesSerialRemoveMutationOptions<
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

export function getNetworksNetworkIdDevicesSerialUplinkQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return ['networks', '/networks/{networkId}/devices/{serial}/uplink', params, params2] as const
}

export function getNetworksNetworkIdDevicesSerialUplinkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialUplinkQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialUplinkQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .uplink.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerialUplink<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialUplinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialUplinkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerialUplink<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialUplinkQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialUplinkQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/wireless/status',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialWirelessStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey>
  >({
    queryKey: getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .devices(params2)
        .wireless.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdDevicesSerialWirelessStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdDevicesSerialWirelessStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdDevicesSerialWirelessStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdDevicesSerialWirelessStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdEventsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/events', params, keyArgs] as const
}

export function getNetworksNetworkIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdEventsQueryKey>
  >({
    queryKey: getNetworksNetworkIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdEventsEventTypesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/events/eventTypes', params] as const
}

export function getNetworksNetworkIdEventsEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['events']['eventTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdEventsEventTypesQueryKey>
  >({
    queryKey: getNetworksNetworkIdEventsEventTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .events.eventTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdEventsEventTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdEventsEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['events']['eventTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdEventsEventTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdEventsEventTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdEventsEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['events']['eventTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdEventsEventTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdFailedConnectionsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/failedConnections', params, keyArgs] as const
}

export function getNetworksNetworkIdFailedConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdFailedConnectionsQueryKey>
  >({
    queryKey: getNetworksNetworkIdFailedConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .failedConnections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdFailedConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFailedConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdFailedConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdFailedConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFailedConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdFailedConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdFirewalledServicesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/firewalledServices', params] as const
}

export function getNetworksNetworkIdFirewalledServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['firewalledServices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdFirewalledServicesQueryKey>
  >({
    queryKey: getNetworksNetworkIdFirewalledServicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .firewalledServices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdFirewalledServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFirewalledServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['firewalledServices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdFirewalledServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdFirewalledServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFirewalledServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['firewalledServices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdFirewalledServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdFirewalledServicesServiceQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/firewalledServices/{service}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdFirewalledServicesServiceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdFirewalledServicesServiceQueryKey>
  >({
    queryKey: getNetworksNetworkIdFirewalledServicesServiceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .firewalledServices(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdFirewalledServicesService<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFirewalledServicesServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdFirewalledServicesServiceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdFirewalledServicesService<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFirewalledServicesServiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdFirewalledServicesServiceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdFirewalledServicesServiceMutationKey() {
  return ['networks', '/networks/{networkId}/firewalledServices/{service}', 'PUT'] as const
}

export function getPutNetworksNetworkIdFirewalledServicesServiceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdFirewalledServicesServiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .firewalledServices(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdFirewalledServicesService<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdFirewalledServicesServiceMutationOptions<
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

export function getNetworksNetworkIdFloorPlansQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/floorPlans', params] as const
}

export function getNetworksNetworkIdFloorPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdFloorPlansQueryKey>
  >({
    queryKey: getNetworksNetworkIdFloorPlansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .floorPlans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdFloorPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFloorPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdFloorPlansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdFloorPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFloorPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdFloorPlansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdFloorPlansMutationKey() {
  return ['networks', '/networks/{networkId}/floorPlans', 'POST'] as const
}

export function getPostNetworksNetworkIdFloorPlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdFloorPlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).floorPlans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdFloorPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdFloorPlansMutationOptions<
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

export function getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
) {
  return ['networks', '/networks/{networkId}/floorPlans/{floorPlanId}', params, params2] as const
}

export function getNetworksNetworkIdFloorPlansFloorPlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .floorPlans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdFloorPlansFloorPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdFloorPlansFloorPlanIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdFloorPlansFloorPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdFloorPlansFloorPlanIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdFloorPlansFloorPlanIdMutationKey() {
  return ['networks', '/networks/{networkId}/floorPlans/{floorPlanId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdFloorPlansFloorPlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdFloorPlansFloorPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).floorPlans(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdFloorPlansFloorPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdFloorPlansFloorPlanIdMutationOptions<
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

export function getDeleteNetworksNetworkIdFloorPlansFloorPlanIdMutationKey() {
  return ['networks', '/networks/{networkId}/floorPlans/{floorPlanId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdFloorPlansFloorPlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdFloorPlansFloorPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .floorPlans(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdFloorPlansFloorPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdFloorPlansFloorPlanIdMutationOptions<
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

export function getNetworksNetworkIdL3FirewallRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/l3FirewallRules', params] as const
}

export function getNetworksNetworkIdL3FirewallRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdL3FirewallRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdL3FirewallRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .l3FirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdL3FirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdL3FirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdL3FirewallRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdL3FirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdL3FirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdL3FirewallRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdL3FirewallRulesMutationKey() {
  return ['networks', '/networks/{networkId}/l3FirewallRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdL3FirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdL3FirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).l3FirewallRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdL3FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdL3FirewallRulesMutationOptions<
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

export function getNetworksNetworkIdL7FirewallRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/l7FirewallRules', params] as const
}

export function getNetworksNetworkIdL7FirewallRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdL7FirewallRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdL7FirewallRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .l7FirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdL7FirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdL7FirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdL7FirewallRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdL7FirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdL7FirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdL7FirewallRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdL7FirewallRulesMutationKey() {
  return ['networks', '/networks/{networkId}/l7FirewallRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdL7FirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdL7FirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).l7FirewallRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdL7FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdL7FirewallRulesMutationOptions<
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

export function getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/l7FirewallRules/applicationCategories',
    params,
  ] as const
}

export function getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey>
  >({
    queryKey: getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .l7FirewallRules.applicationCategories.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdL7FirewallRulesApplicationCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdL7FirewallRulesApplicationCategories<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdLatencyStatsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/latencyStats', params, keyArgs] as const
}

export function getNetworksNetworkIdLatencyStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdLatencyStatsQueryKey>
  >({
    queryKey: getNetworksNetworkIdLatencyStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdLatencyStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdLatencyStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdLatencyStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdLatencyStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdLatencyStatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdMerakiAuthUsersQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/merakiAuthUsers', params] as const
}

export function getNetworksNetworkIdMerakiAuthUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersQueryKey>
  >({
    queryKey: getNetworksNetworkIdMerakiAuthUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .merakiAuthUsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdMerakiAuthUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdMerakiAuthUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdMerakiAuthUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdMerakiAuthUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/merakiAuthUsers/{merakiAuthUserId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .merakiAuthUsers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdOneToManyNatRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/oneToManyNatRules', params] as const
}

export function getNetworksNetworkIdOneToManyNatRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdOneToManyNatRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdOneToManyNatRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .oneToManyNatRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdOneToManyNatRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdOneToManyNatRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdOneToManyNatRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdOneToManyNatRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdOneToManyNatRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdOneToManyNatRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdOneToManyNatRulesMutationKey() {
  return ['networks', '/networks/{networkId}/oneToManyNatRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdOneToManyNatRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdOneToManyNatRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).oneToManyNatRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdOneToManyNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdOneToManyNatRulesMutationOptions<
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

export function getNetworksNetworkIdOneToOneNatRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/oneToOneNatRules', params] as const
}

export function getNetworksNetworkIdOneToOneNatRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdOneToOneNatRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdOneToOneNatRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .oneToOneNatRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdOneToOneNatRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdOneToOneNatRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdOneToOneNatRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdOneToOneNatRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdOneToOneNatRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdOneToOneNatRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdOneToOneNatRulesMutationKey() {
  return ['networks', '/networks/{networkId}/oneToOneNatRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdOneToOneNatRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdOneToOneNatRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).oneToOneNatRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdOneToOneNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdOneToOneNatRulesMutationOptions<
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

export function getNetworksNetworkIdPiiPiiKeysQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/piiKeys', params, keyArgs] as const
}

export function getNetworksNetworkIdPiiPiiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdPiiPiiKeysQueryKey>
  >({
    queryKey: getNetworksNetworkIdPiiPiiKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .pii.piiKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdPiiPiiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiPiiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdPiiPiiKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdPiiPiiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiPiiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdPiiPiiKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdPiiRequestsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/pii/requests', params] as const
}

export function getNetworksNetworkIdPiiRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdPiiRequestsQueryKey>
  >({
    queryKey: getNetworksNetworkIdPiiRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .pii.requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdPiiRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdPiiRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdPiiRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdPiiRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdPiiRequestsMutationKey() {
  return ['networks', '/networks/{networkId}/pii/requests', 'POST'] as const
}

export function getPostNetworksNetworkIdPiiRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdPiiRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).pii.requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdPiiRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdPiiRequestsMutationOptions<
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

export function getNetworksNetworkIdPiiRequestsRequestIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
) {
  return ['networks', '/networks/{networkId}/pii/requests/{requestId}', params, params2] as const
}

export function getNetworksNetworkIdPiiRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdPiiRequestsRequestIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdPiiRequestsRequestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .pii.requests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdPiiRequestsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdPiiRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdPiiRequestsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdPiiRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNetworksNetworkIdPiiRequestsRequestIdMutationKey() {
  return ['networks', '/networks/{networkId}/pii/requests/{requestId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdPiiRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdPiiRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .pii.requests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdPiiRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdPiiRequestsRequestIdMutationOptions<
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

export function getNetworksNetworkIdPiiSmDevicesForKeyQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/smDevicesForKey', params, keyArgs] as const
}

export function getNetworksNetworkIdPiiSmDevicesForKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdPiiSmDevicesForKeyQueryKey>
  >({
    queryKey: getNetworksNetworkIdPiiSmDevicesForKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .pii.smDevicesForKey.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdPiiSmDevicesForKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiSmDevicesForKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdPiiSmDevicesForKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdPiiSmDevicesForKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiSmDevicesForKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdPiiSmDevicesForKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdPiiSmOwnersForKeyQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/smOwnersForKey', params, keyArgs] as const
}

export function getNetworksNetworkIdPiiSmOwnersForKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdPiiSmOwnersForKeyQueryKey>
  >({
    queryKey: getNetworksNetworkIdPiiSmOwnersForKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .pii.smOwnersForKey.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdPiiSmOwnersForKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiSmOwnersForKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdPiiSmOwnersForKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdPiiSmOwnersForKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPiiSmOwnersForKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdPiiSmOwnersForKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdPortForwardingRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/portForwardingRules', params] as const
}

export function getNetworksNetworkIdPortForwardingRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdPortForwardingRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdPortForwardingRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .portForwardingRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdPortForwardingRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPortForwardingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdPortForwardingRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdPortForwardingRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdPortForwardingRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdPortForwardingRulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdPortForwardingRulesMutationKey() {
  return ['networks', '/networks/{networkId}/portForwardingRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdPortForwardingRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdPortForwardingRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).portForwardingRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdPortForwardingRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdPortForwardingRulesMutationOptions<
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

export function getNetworksNetworkIdSecurityIntrusionSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/security/intrusionSettings', params] as const
}

export function getNetworksNetworkIdSecurityIntrusionSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['security']['intrusionSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSecurityIntrusionSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSecurityIntrusionSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .security.intrusionSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSecurityIntrusionSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSecurityIntrusionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['intrusionSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSecurityIntrusionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSecurityIntrusionSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSecurityIntrusionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['intrusionSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSecurityIntrusionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSecurityIntrusionSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/security/intrusionSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdSecurityIntrusionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSecurityIntrusionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .security.intrusionSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSecurityIntrusionSettingsMutationOptions<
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

export function getNetworksNetworkIdSecurityMalwareSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/security/malwareSettings', params] as const
}

export function getNetworksNetworkIdSecurityMalwareSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSecurityMalwareSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSecurityMalwareSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .security.malwareSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSecurityMalwareSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSecurityMalwareSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['malwareSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSecurityMalwareSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSecurityMalwareSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSecurityMalwareSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['malwareSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSecurityMalwareSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSecurityMalwareSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/security/malwareSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdSecurityMalwareSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['security']['malwareSettings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSecurityMalwareSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .security.malwareSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSecurityMalwareSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['security']['malwareSettings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['security']['malwareSettings']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSecurityMalwareSettingsMutationOptions<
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

export function getNetworksNetworkIdSecurityEventsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/securityEvents', params, keyArgs] as const
}

export function getNetworksNetworkIdSecurityEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSecurityEventsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSecurityEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .securityEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSecurityEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSecurityEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSecurityEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSecurityEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSecurityEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSecurityEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSiteToSiteVpnQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/siteToSiteVpn', params] as const
}

export function getNetworksNetworkIdSiteToSiteVpnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSiteToSiteVpnQueryKey>
  >({
    queryKey: getNetworksNetworkIdSiteToSiteVpnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .siteToSiteVpn.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSiteToSiteVpn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSiteToSiteVpnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSiteToSiteVpnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSiteToSiteVpn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSiteToSiteVpnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSiteToSiteVpnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSiteToSiteVpnMutationKey() {
  return ['networks', '/networks/{networkId}/siteToSiteVpn', 'PUT'] as const
}

export function getPutNetworksNetworkIdSiteToSiteVpnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSiteToSiteVpnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).siteToSiteVpn.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSiteToSiteVpn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdSiteToSiteVpnMutationOptions<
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

export function getPostNetworksNetworkIdSmBypassActivationLockAttemptsMutationKey() {
  return ['networks', '/networks/{networkId}/sm/bypassActivationLockAttempts', 'POST'] as const
}

export function getPostNetworksNetworkIdSmBypassActivationLockAttemptsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSmBypassActivationLockAttemptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .sm.bypassActivationLockAttempts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSmBypassActivationLockAttempts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSmBypassActivationLockAttemptsMutationOptions<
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

export function getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/sm/bypassActivationLockAttempts/{attemptId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.bypassActivationLockAttempts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSmDeviceFieldsMutationKey() {
  return ['networks', '/networks/{networkId}/sm/device/fields', 'PUT'] as const
}

export function getPutNetworksNetworkIdSmDeviceFieldsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSmDeviceFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).sm.device.fields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSmDeviceFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['sm']['device']['fields']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSmDeviceFieldsMutationOptions<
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

export function getPutNetworksNetworkIdSmDeviceWipeMutationKey() {
  return ['networks', '/networks/{networkId}/sm/device/wipe', 'PUT'] as const
}

export function getPutNetworksNetworkIdSmDeviceWipeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSmDeviceWipeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).sm.device.wipe.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSmDeviceWipe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdSmDeviceWipeMutationOptions<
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

export function getPostNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsMutationKey() {
  return ['networks', '/networks/{networkId}/sm/device/{deviceId}/refreshDetails', 'POST'] as const
}

export function getPostNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['device']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .sm.device(params2)
        .refreshDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSmDeviceDeviceIdRefreshDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['device']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['sm']['device']
              >['refreshDetails']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsMutationOptions<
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

export function getNetworksNetworkIdSmDevicesQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/devices', params, keyArgs] as const
}

export function getNetworksNetworkIdSmDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDevicesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSmDevicesCheckinMutationKey() {
  return ['networks', '/networks/{networkId}/sm/devices/checkin', 'PUT'] as const
}

export function getPutNetworksNetworkIdSmDevicesCheckinMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSmDevicesCheckinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).sm.devices.checkin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSmDevicesCheckin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSmDevicesCheckinMutationOptions<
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

export function getPutNetworksNetworkIdSmDevicesTagsMutationKey() {
  return ['networks', '/networks/{networkId}/sm/devices/tags', 'PUT'] as const
}

export function getPutNetworksNetworkIdSmDevicesTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSmDevicesTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).sm.devices.tags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSmDevicesTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['sm']['devices']['tags']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSmDevicesTagsMutationOptions<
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

export function getPostNetworksNetworkIdSmDevicesDeviceIdUnenrollMutationKey() {
  return ['networks', '/networks/{networkId}/sm/devices/{deviceId}/unenroll', 'POST'] as const
}

export function getPostNetworksNetworkIdSmDevicesDeviceIdUnenrollMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSmDevicesDeviceIdUnenrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .sm.devices(params2)
        .unenroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSmDevicesDeviceIdUnenroll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSmDevicesDeviceIdUnenrollMutationOptions<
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

export function getNetworksNetworkIdSmProfilesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/sm/profiles', params] as const
}

export function getNetworksNetworkIdSmProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmProfilesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmProfilesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmTargetGroupsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/targetGroups', params, keyArgs] as const
}

export function getNetworksNetworkIdSmTargetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmTargetGroupsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmTargetGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.targetGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmTargetGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmTargetGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmTargetGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmTargetGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmTargetGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmTargetGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdSmTargetGroupsMutationKey() {
  return ['networks', '/networks/{networkId}/sm/targetGroups', 'POST'] as const
}

export function getPostNetworksNetworkIdSmTargetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSmTargetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).sm.targetGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSmTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdSmTargetGroupsMutationOptions<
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

export function getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.targetGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmTargetGroupsTargetGroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmTargetGroupsTargetGroupId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationKey() {
  return ['networks', '/networks/{networkId}/sm/targetGroups/{targetGroupId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .sm.targetGroups(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSmTargetGroupsTargetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationOptions<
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

export function getDeleteNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationKey() {
  return ['networks', '/networks/{networkId}/sm/targetGroups/{targetGroupId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .sm.targetGroups(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdSmTargetGroupsTargetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdSmTargetGroupsTargetGroupIdMutationOptions<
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

export function getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/sm/user/{userId}/deviceProfiles',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.user(params2)
        .deviceProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmUserUserIdDeviceProfiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmUserUserIdDeviceProfiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/user/{userId}/softwares', params, params2] as const
}

export function getNetworksNetworkIdSmUserUserIdSoftwaresQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.user(params2)
        .softwares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmUserUserIdSoftwares<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmUserUserIdSoftwaresQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmUserUserIdSoftwares<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmUserUserIdSoftwaresQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmUsersQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/users', params, keyArgs] as const
}

export function getNetworksNetworkIdSmUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmUsersQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm.users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/cellularUsageHistory',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .cellularUsageHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdCellularUsageHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdCellularUsageHistory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdCertsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/certs', params, params2] as const
}

export function getNetworksNetworkIdSmDeviceIdCertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdCertsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdCertsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .certs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdCertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdCertsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdCerts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdCertsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdCertsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/deviceProfiles',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .deviceProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdDeviceProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdDeviceProfiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/networkAdapters',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .networkAdapters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdNetworkAdapters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdNetworkAdapters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/restrictions', params, params2] as const
}

export function getNetworksNetworkIdSmDeviceIdRestrictionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .restrictions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdRestrictions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdRestrictionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdRestrictions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdRestrictionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/securityCenters',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdSecurityCentersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .securityCenters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdSecurityCenters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdSecurityCentersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdSecurityCenters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdSecurityCentersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/softwares', params, params2] as const
}

export function getNetworksNetworkIdSmDeviceIdSoftwaresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .softwares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdSoftwares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdSoftwaresQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdSoftwares<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdSoftwaresQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdWlanListsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/wlanLists', params, params2] as const
}

export function getNetworksNetworkIdSmDeviceIdWlanListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmDeviceIdWlanListsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmDeviceIdWlanListsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .wlanLists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmDeviceIdWlanLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdWlanListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdWlanListsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmDeviceIdWlanLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmDeviceIdWlanListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmDeviceIdWlanListsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSnmpSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/snmpSettings', params] as const
}

export function getNetworksNetworkIdSnmpSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['snmpSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSnmpSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSnmpSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .snmpSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSnmpSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSnmpSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['snmpSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSnmpSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSnmpSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSnmpSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['snmpSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSnmpSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSplashLoginAttemptsQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/splashLoginAttempts', params, keyArgs] as const
}

export function getNetworksNetworkIdSplashLoginAttemptsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSplashLoginAttemptsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSplashLoginAttemptsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .splashLoginAttempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSplashLoginAttempts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSplashLoginAttemptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSplashLoginAttemptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSplashLoginAttempts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSplashLoginAttemptsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSplashLoginAttemptsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdSplitMutationKey() {
  return ['networks', '/networks/{networkId}/split', 'POST'] as const
}

export function getPostNetworksNetworkIdSplitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.networks>['split']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['split']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSplitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).split.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSplit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.networks>['split']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['split']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdSplitMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdSsidsQueryKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}/ssids', params] as const
}

export function getNetworksNetworkIdSsidsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['ssids']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSsidsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSsidsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .ssids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSsids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['ssids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSsidsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSsids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['ssids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSsidsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSsidsNumberQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return ['networks', '/networks/{networkId}/ssids/{number}', params, params2] as const
}

export function getNetworksNetworkIdSsidsNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSsidsNumberQueryKey>
  >({
    queryKey: getNetworksNetworkIdSsidsNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .ssids(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSsidsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSsidsNumberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSsidsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSsidsNumberQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSsidsNumberMutationKey() {
  return ['networks', '/networks/{networkId}/ssids/{number}', 'PUT'] as const
}

export function getPutNetworksNetworkIdSsidsNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSsidsNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).ssids(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSsidsNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdSsidsNumberMutationOptions<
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

export function getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/ssids/{number}/l3FirewallRules',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .ssids(params2)
        .l3FirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSsidsNumberL3FirewallRules<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSsidsNumberL3FirewallRules<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSsidsNumberL3FirewallRulesMutationKey() {
  return ['networks', '/networks/{networkId}/ssids/{number}/l3FirewallRules', 'PUT'] as const
}

export function getPutNetworksNetworkIdSsidsNumberL3FirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSsidsNumberL3FirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .ssids(params2)
        .l3FirewallRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSsidsNumberL3FirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSsidsNumberL3FirewallRulesMutationOptions<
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

export function getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/ssids/{number}/splashSettings',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSsidsNumberSplashSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .ssids(params2)
        .splashSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSsidsNumberSplashSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSsidsNumberSplashSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSsidsNumberSplashSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSsidsNumberSplashSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSsidsNumberSplashSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/ssids/{number}/splashSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdSsidsNumberSplashSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSsidsNumberSplashSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .ssids(params2)
        .splashSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSsidsNumberSplashSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSsidsNumberSplashSettingsMutationOptions<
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

export function getNetworksNetworkIdStaticRoutesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/staticRoutes', params] as const
}

export function getNetworksNetworkIdStaticRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdStaticRoutesQueryKey>
  >({
    queryKey: getNetworksNetworkIdStaticRoutesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .staticRoutes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdStaticRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdStaticRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdStaticRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdStaticRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdStaticRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdStaticRoutesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdStaticRoutesMutationKey() {
  return ['networks', '/networks/{networkId}/staticRoutes', 'POST'] as const
}

export function getPostNetworksNetworkIdStaticRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdStaticRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).staticRoutes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdStaticRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdStaticRoutesMutationOptions<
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

export function getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/staticRoutes/{staticRouteId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdStaticRoutesStaticRouteIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .staticRoutes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdStaticRoutesStaticRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdStaticRoutesStaticRouteIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdStaticRoutesStaticRouteId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdStaticRoutesStaticRouteIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdStaticRoutesStaticRouteIdMutationKey() {
  return ['networks', '/networks/{networkId}/staticRoutes/{staticRouteId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdStaticRoutesStaticRouteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdStaticRoutesStaticRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).staticRoutes(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdStaticRoutesStaticRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdStaticRoutesStaticRouteIdMutationOptions<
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

export function getDeleteNetworksNetworkIdStaticRoutesStaticRouteIdMutationKey() {
  return ['networks', '/networks/{networkId}/staticRoutes/{staticRouteId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdStaticRoutesStaticRouteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdStaticRoutesStaticRouteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .staticRoutes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdStaticRoutesStaticRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdStaticRoutesStaticRouteIdMutationOptions<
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

export function getPostNetworksNetworkIdSwapWarmSpareMutationKey() {
  return ['networks', '/networks/{networkId}/swapWarmSpare', 'POST'] as const
}

export function getPostNetworksNetworkIdSwapWarmSpareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwapWarmSpareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).swapWarmSpare.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwapWarmSpare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdSwapWarmSpareMutationOptions<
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

export function getNetworksNetworkIdSwitchLinkAggregationsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/linkAggregations', params] as const
}

export function getNetworksNetworkIdSwitchLinkAggregationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchLinkAggregationsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchLinkAggregationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.linkAggregations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchLinkAggregations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchLinkAggregationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchLinkAggregationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchLinkAggregations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchLinkAggregationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchLinkAggregationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdSwitchLinkAggregationsMutationKey() {
  return ['networks', '/networks/{networkId}/switch/linkAggregations', 'POST'] as const
}

export function getPostNetworksNetworkIdSwitchLinkAggregationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwitchLinkAggregationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.linkAggregations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwitchLinkAggregations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSwitchLinkAggregationsMutationOptions<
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

export function getPutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
    'PUT',
  ] as const
}

export function getPutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.linkAggregations(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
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
    getPutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationOptions<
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

export function getDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
    'DELETE',
  ] as const
}

export function getDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.linkAggregations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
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
    getDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdMutationOptions<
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

export function getNetworksNetworkIdSwitchPortSchedulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/portSchedules', params] as const
}

export function getNetworksNetworkIdSwitchPortSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchPortSchedulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchPortSchedulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.portSchedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchPortSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchPortSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchPortSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchPortSchedules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchPortSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchPortSchedulesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdSwitchPortSchedulesMutationKey() {
  return ['networks', '/networks/{networkId}/switch/portSchedules', 'POST'] as const
}

export function getPostNetworksNetworkIdSwitchPortSchedulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwitchPortSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).switch.portSchedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwitchPortSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['portSchedules']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSwitchPortSchedulesMutationOptions<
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

export function getPutNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationKey() {
  return ['networks', '/networks/{networkId}/switch/portSchedules/{portScheduleId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.portSchedules(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchPortSchedulesPortScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationOptions<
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

export function getDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
    'DELETE',
  ] as const
}

export function getDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.portSchedules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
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
    getDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings', params] as const
}

export function getNetworksNetworkIdSwitchSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSwitchSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).switch.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdSwitchSettingsMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsMtuQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/mtu', params] as const
}

export function getNetworksNetworkIdSwitchSettingsMtuQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsMtuQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsMtuQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.mtu.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettingsMtu<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsMtuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsMtuQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettingsMtu<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsMtuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsMtuQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSwitchSettingsMtuMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings/mtu', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchSettingsMtuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchSettingsMtuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).switch.settings.mtu.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchSettingsMtu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSwitchSettingsMtuMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsMulticastQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/multicast', params] as const
}

export function getNetworksNetworkIdSwitchSettingsMulticastQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsMulticastQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsMulticastQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.multicast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettingsMulticast<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsMulticastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsMulticastQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettingsMulticast<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsMulticastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsMulticastQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSwitchSettingsMulticastMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings/multicast', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchSettingsMulticastMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchSettingsMulticastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.multicast.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchSettingsMulticast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSwitchSettingsMulticastMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsQosRulesQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules', params] as const
}

export function getNetworksNetworkIdSwitchSettingsQosRulesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsQosRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettingsQosRules<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQosRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettingsQosRules<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQosRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdSwitchSettingsQosRulesMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules', 'POST'] as const
}

export function getPostNetworksNetworkIdSwitchSettingsQosRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwitchSettingsQosRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwitchSettingsQosRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSwitchSettingsQosRulesMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules/order', params] as const
}

export function getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules.order.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettingsQosRulesOrder<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettingsQosRulesOrder<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSwitchSettingsQosRulesOrderMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules/order', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchSettingsQosRulesOrderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchSettingsQosRulesOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules.order.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchSettingsQosRulesOrder<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSwitchSettingsQosRulesOrderMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettingsQosRulesQosRuleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettingsQosRulesQosRuleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchSettingsQosRulesQosRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationOptions<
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

export function getDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    'DELETE',
  ] as const
}

export function getDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.qosRules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']
            >['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdMutationOptions<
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

export function getNetworksNetworkIdSwitchSettingsStormControlQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/stormControl', params] as const
}

export function getNetworksNetworkIdSwitchSettingsStormControlQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchSettingsStormControlQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchSettingsStormControlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.stormControl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchSettingsStormControl<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsStormControlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsStormControlQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchSettingsStormControl<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchSettingsStormControlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchSettingsStormControlQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSwitchSettingsStormControlMutationKey() {
  return ['networks', '/networks/{networkId}/switch/settings/stormControl', 'PUT'] as const
}

export function getPutNetworksNetworkIdSwitchSettingsStormControlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSwitchSettingsStormControlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switch.settings.stormControl.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSwitchSettingsStormControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSwitchSettingsStormControlMutationOptions<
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

export function getNetworksNetworkIdSwitchStacksQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switchStacks', params] as const
}

export function getNetworksNetworkIdSwitchStacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchStacksQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchStacksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switchStacks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchStacks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchStacksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchStacks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchStacksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdSwitchStacksMutationKey() {
  return ['networks', '/networks/{networkId}/switchStacks', 'POST'] as const
}

export function getPostNetworksNetworkIdSwitchStacksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwitchStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).switchStacks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwitchStacks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdSwitchStacksMutationOptions<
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

export function getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/switchStacks/{switchStackId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdSwitchStacksSwitchStackIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .switchStacks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSwitchStacksSwitchStackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSwitchStacksSwitchStackIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSwitchStacksSwitchStackId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSwitchStacksSwitchStackIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNetworksNetworkIdSwitchStacksSwitchStackIdMutationKey() {
  return ['networks', '/networks/{networkId}/switchStacks/{switchStackId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdSwitchStacksSwitchStackIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdSwitchStacksSwitchStackIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switchStacks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdSwitchStacksSwitchStackId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdSwitchStacksSwitchStackIdMutationOptions<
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

export function getPostNetworksNetworkIdSwitchStacksSwitchStackIdAddMutationKey() {
  return ['networks', '/networks/{networkId}/switchStacks/{switchStackId}/add', 'POST'] as const
}

export function getPostNetworksNetworkIdSwitchStacksSwitchStackIdAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwitchStacksSwitchStackIdAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switchStacks(params2)
        .add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwitchStacksSwitchStackIdAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSwitchStacksSwitchStackIdAddMutationOptions<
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

export function getPostNetworksNetworkIdSwitchStacksSwitchStackIdRemoveMutationKey() {
  return ['networks', '/networks/{networkId}/switchStacks/{switchStackId}/remove', 'POST'] as const
}

export function getPostNetworksNetworkIdSwitchStacksSwitchStackIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdSwitchStacksSwitchStackIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .switchStacks(params2)
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdSwitchStacksSwitchStackIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdSwitchStacksSwitchStackIdRemoveMutationOptions<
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

export function getNetworksNetworkIdSyslogServersQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/syslogServers', params] as const
}

export function getNetworksNetworkIdSyslogServersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSyslogServersQueryKey>
  >({
    queryKey: getNetworksNetworkIdSyslogServersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .syslogServers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSyslogServers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSyslogServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSyslogServersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSyslogServers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSyslogServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSyslogServersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdSyslogServersMutationKey() {
  return ['networks', '/networks/{networkId}/syslogServers', 'PUT'] as const
}

export function getPutNetworksNetworkIdSyslogServersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSyslogServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).syslogServers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSyslogServers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdSyslogServersMutationOptions<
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

export function getNetworksNetworkIdTrafficQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/traffic', params, keyArgs] as const
}

export function getNetworksNetworkIdTrafficQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdTrafficQueryKey>
  >({
    queryKey: getNetworksNetworkIdTrafficQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .traffic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdTraffic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdTrafficQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdTrafficQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdTraffic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdTrafficQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdTrafficQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdUnbindMutationKey() {
  return ['networks', '/networks/{networkId}/unbind', 'POST'] as const
}

export function getPostNetworksNetworkIdUnbindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdUnbindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).unbind.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdUnbind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdUnbindMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdUplinkSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/uplinkSettings', params] as const
}

export function getNetworksNetworkIdUplinkSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdUplinkSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdUplinkSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .uplinkSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdUplinkSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdUplinkSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdUplinkSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdUplinkSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdUplinkSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdUplinkSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdUplinkSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/uplinkSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdUplinkSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdUplinkSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).uplinkSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdUplinkSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdUplinkSettingsMutationOptions<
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

export function getNetworksNetworkIdVlansQueryKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}/vlans', params] as const
}

export function getNetworksNetworkIdVlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['vlans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdVlansQueryKey>
  >({
    queryKey: getNetworksNetworkIdVlansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .vlans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdVlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdVlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['vlans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdVlansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdVlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdVlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['vlans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdVlansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdVlansMutationKey() {
  return ['networks', '/networks/{networkId}/vlans', 'POST'] as const
}

export function getPostNetworksNetworkIdVlansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdVlansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).vlans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdVlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworksNetworkIdVlansMutationOptions<TError, TOnMutateResult>(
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

export function getNetworksNetworkIdVlansVlanIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
) {
  return ['networks', '/networks/{networkId}/vlans/{vlanId}', params, params2] as const
}

export function getNetworksNetworkIdVlansVlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdVlansVlanIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdVlansVlanIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .vlans(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdVlansVlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdVlansVlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdVlansVlanIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdVlansVlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdVlansVlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdVlansVlanIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdVlansVlanIdMutationKey() {
  return ['networks', '/networks/{networkId}/vlans/{vlanId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdVlansVlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdVlansVlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).vlans(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdVlansVlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdVlansVlanIdMutationOptions<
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

export function getDeleteNetworksNetworkIdVlansVlanIdMutationKey() {
  return ['networks', '/networks/{networkId}/vlans/{vlanId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdVlansVlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdVlansVlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).vlans(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdVlansVlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNetworksNetworkIdVlansVlanIdMutationOptions<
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

export function getNetworksNetworkIdVlansEnabledStateQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/vlansEnabledState', params] as const
}

export function getNetworksNetworkIdVlansEnabledStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdVlansEnabledStateQueryKey>
  >({
    queryKey: getNetworksNetworkIdVlansEnabledStateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .vlansEnabledState.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdVlansEnabledState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdVlansEnabledStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdVlansEnabledStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdVlansEnabledState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdVlansEnabledStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdVlansEnabledStateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdVlansEnabledStateMutationKey() {
  return ['networks', '/networks/{networkId}/vlansEnabledState', 'PUT'] as const
}

export function getPutNetworksNetworkIdVlansEnabledStateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdVlansEnabledStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).vlansEnabledState.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdVlansEnabledState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdVlansEnabledStateMutationOptions<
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

export function getNetworksNetworkIdWarmSpareSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/warmSpareSettings', params] as const
}

export function getNetworksNetworkIdWarmSpareSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdWarmSpareSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdWarmSpareSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .warmSpareSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdWarmSpareSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWarmSpareSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdWarmSpareSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdWarmSpareSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWarmSpareSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdWarmSpareSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdWarmSpareSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/warmSpareSettings', 'PUT'] as const
}

export function getPutNetworksNetworkIdWarmSpareSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdWarmSpareSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).warmSpareSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdWarmSpareSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdWarmSpareSettingsMutationOptions<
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

export function getNetworksNetworkIdWirelessRfProfilesQueryKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/wireless/rfProfiles', params, keyArgs] as const
}

export function getNetworksNetworkIdWirelessRfProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesQueryKey>
  >({
    queryKey: getNetworksNetworkIdWirelessRfProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .wireless.rfProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdWirelessRfProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdWirelessRfProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdWirelessRfProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdWirelessRfProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworksNetworkIdWirelessRfProfilesMutationKey() {
  return ['networks', '/networks/{networkId}/wireless/rfProfiles', 'POST'] as const
}

export function getPostNetworksNetworkIdWirelessRfProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworksNetworkIdWirelessRfProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).wireless.rfProfiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworksNetworkIdWirelessRfProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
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
  const mutationDefaults = getPostNetworksNetworkIdWirelessRfProfilesMutationOptions<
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

export function getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
    params,
    params2,
  ] as const
}

export function getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey>
  >({
    queryKey: getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .wireless.rfProfiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdWirelessRfProfilesRfProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdWirelessRfProfilesRfProfileId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationKey() {
  return ['networks', '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .wireless.rfProfiles(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdWirelessRfProfilesRfProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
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
  const mutationDefaults = getPutNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationOptions<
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

export function getDeleteNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationKey() {
  return ['networks', '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}', 'DELETE'] as const
}

export function getDeleteNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .networks(params)
        .wireless.rfProfiles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworksNetworkIdWirelessRfProfilesRfProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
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
  const mutationDefaults = getDeleteNetworksNetworkIdWirelessRfProfilesRfProfileIdMutationOptions<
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

export function getNetworksNetworkIdWirelessSettingsQueryKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/wireless/settings', params] as const
}

export function getNetworksNetworkIdWirelessSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdWirelessSettingsQueryKey>
  >({
    queryKey: getNetworksNetworkIdWirelessSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .wireless.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdWirelessSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWirelessSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdWirelessSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdWirelessSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdWirelessSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdWirelessSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdWirelessSettingsMutationKey() {
  return ['networks', '/networks/{networkId}/wireless/settings', 'PUT'] as const
}

export function getPutNetworksNetworkIdWirelessSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdWirelessSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).wireless.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdWirelessSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[0]
          options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNetworksNetworkIdWirelessSettingsMutationOptions<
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

export function getPutNetworksNetworkIdSmDevicesLockMutationKey() {
  return ['networks', '/networks/{network_id}/sm/devices/lock', 'PUT'] as const
}

export function getPutNetworksNetworkIdSmDevicesLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[0]
      options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNetworksNetworkIdSmDevicesLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.networks(params).sm.devices.lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkIdSmDevicesLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.networks>['sm']['devices']['lock']['put']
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
  const mutationDefaults = getPutNetworksNetworkIdSmDevicesLockMutationOptions<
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

export function getNetworksNetworkIdSmIdConnectivityQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/connectivity',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdConnectivityQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmIdConnectivityQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmIdConnectivityQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .connectivity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmIdConnectivity<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdConnectivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmIdConnectivityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmIdConnectivity<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdConnectivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmIdConnectivityQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmIdDesktopLogsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/desktopLogs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdDesktopLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmIdDesktopLogsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmIdDesktopLogsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .desktopLogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmIdDesktopLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdDesktopLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmIdDesktopLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmIdDesktopLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdDesktopLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmIdDesktopLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/deviceCommandLogs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdDeviceCommandLogsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .deviceCommandLogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmIdDeviceCommandLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmIdDeviceCommandLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmIdDeviceCommandLogs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmIdDeviceCommandLogsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmIdPerformanceHistoryQueryKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/performanceHistory',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdPerformanceHistoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworksNetworkIdSmIdPerformanceHistoryQueryKey>
  >({
    queryKey: getNetworksNetworkIdSmIdPerformanceHistoryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .networks(params)
        .sm(params2)
        .performanceHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNetworksNetworkIdSmIdPerformanceHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdPerformanceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworksNetworkIdSmIdPerformanceHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworksNetworkIdSmIdPerformanceHistory<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworksNetworkIdSmIdPerformanceHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworksNetworkIdSmIdPerformanceHistoryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsQueryKey() {
  return ['organizations', '/organizations'] as const
}

export function getOrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsQueryKey>
  >({
    queryKey: getOrganizationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}', params] as const
}

export function getOrganizationsOrganizationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdActionBatchesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/actionBatches',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdActionBatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdActionBatchesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdActionBatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .actionBatches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdActionBatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdActionBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdActionBatchesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdActionBatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdActionBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdActionBatchesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdActionBatchesMutationKey() {
  return ['organizations', '/organizations/{organizationId}/actionBatches', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdActionBatchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdActionBatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).actionBatches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdActionBatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdActionBatchesMutationOptions<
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

export function getPutOrganizationsOrganizationIdActionBatchesActionBatchIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/actionBatches/{actionBatchId}',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdActionBatchesActionBatchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdActionBatchesActionBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .actionBatches(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdActionBatchesActionBatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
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
    getPutOrganizationsOrganizationIdActionBatchesActionBatchIdMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdActionBatchesActionBatchIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/actionBatches/{actionBatchId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdActionBatchesActionBatchIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdActionBatchesActionBatchIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .actionBatches(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdActionBatchesActionBatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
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
    getDeleteOrganizationsOrganizationIdActionBatchesActionBatchIdMutationOptions<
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

export function getOrganizationsOrganizationIdAdminsQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/admins', params] as const
}

export function getOrganizationsOrganizationIdAdminsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['admins']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdAdminsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdAdminsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .admins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdAdminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdAdmins<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdAdminsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['admins']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdAdminsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdAdminsMutationKey() {
  return ['organizations', '/organizations/{organizationId}/admins', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdAdminsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdAdminsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).admins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdAdminsMutationOptions<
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

export function getPutOrganizationsOrganizationIdAdminsAdminIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/admins/{adminId}', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdAdminsAdminIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['admins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdAdminsAdminIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).admins(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdAdminsAdminId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['admins']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdAdminsAdminIdMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdAdminsAdminIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/admins/{adminId}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrganizationIdAdminsAdminIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['admins']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdAdminsAdminIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .admins(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdAdminsAdminId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['admins']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrganizationIdAdminsAdminIdMutationOptions<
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

export function getOrganizationsOrganizationIdApiRequestsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/apiRequests', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdApiRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdApiRequestsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdApiRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .apiRequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdApiRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdApiRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdApiRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdApiRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdApiRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdApiRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdApiRequestsOverviewQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/apiRequests/overview',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdApiRequestsOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdApiRequestsOverviewQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdApiRequestsOverviewQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .apiRequests.overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdApiRequestsOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdApiRequestsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdApiRequestsOverviewQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdApiRequestsOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdApiRequestsOverviewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdApiRequestsOverviewQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdClaimMutationKey() {
  return ['organizations', '/organizations/{organizationId}/claim', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdClaimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).claim.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdClaimMutationOptions<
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

export function getPostOrganizationsOrganizationIdCloneMutationKey() {
  return ['organizations', '/organizations/{organizationId}/clone', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdCloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdCloneMutationOptions<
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

export function getOrganizationsOrganizationIdConfigTemplatesQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/configTemplates', params] as const
}

export function getOrganizationsOrganizationIdConfigTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['configTemplates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdConfigTemplatesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdConfigTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .configTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdConfigTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdConfigTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['configTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdConfigTemplatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdConfigTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdConfigTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['configTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdConfigTemplatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/configTemplates/{configTemplateId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .configTemplates(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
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
    getDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdMutationOptions<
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

export function getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/configTemplates/{configTemplateId}/switchProfiles',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['configTemplates']
        >['switchProfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['configTemplates']
        >['switchProfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['switchProfiles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['configTemplates']
          >['switchProfiles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey
    >
  >({
    queryKey: getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .configTemplates(params2)
        .switchProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['configTemplates']
        >['switchProfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['configTemplates']
        >['switchProfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['configTemplates']
              >['switchProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['configTemplates']
      >['switchProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['configTemplates']
        >['switchProfiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['configTemplates']
        >['switchProfiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['configTemplates']
              >['switchProfiles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['configTemplates']
      >['switchProfiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdConfigurationChangesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/configurationChanges',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdConfigurationChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdConfigurationChangesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdConfigurationChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .configurationChanges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdConfigurationChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdConfigurationChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdConfigurationChangesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdConfigurationChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdConfigurationChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdConfigurationChangesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdDeviceStatusesQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/deviceStatuses', params] as const
}

export function getOrganizationsOrganizationIdDeviceStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['deviceStatuses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdDeviceStatusesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdDeviceStatusesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .deviceStatuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdDeviceStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdDeviceStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['deviceStatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdDeviceStatusesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdDeviceStatuses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdDeviceStatusesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['deviceStatuses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdDeviceStatusesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdDevicesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/devices', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdDevicesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers',
    params,
  ] as const
}

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .insight.monitoredMediaServers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdInsightMonitoredMediaServers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInsightMonitoredMediaServers<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdInsightMonitoredMediaServersMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers',
    'POST',
  ] as const
}

export function getPostOrganizationsOrganizationIdInsightMonitoredMediaServersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdInsightMonitoredMediaServersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .insight.monitoredMediaServers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdInsightMonitoredMediaServers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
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
    getPostOrganizationsOrganizationIdInsightMonitoredMediaServersMutationOptions<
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

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey
    >
  >({
    queryKey:
      getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .insight.monitoredMediaServers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .insight.monitoredMediaServers(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
            >['put']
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
    getPutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationOptions<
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

export function getDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .insight.monitoredMediaServers(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
            >['delete']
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
    getDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdMutationOptions<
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

export function getOrganizationsOrganizationIdInventoryQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/inventory', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdInventoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdInventoryQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdInventoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .inventory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdInventory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdInventoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdInventory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdInventoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdInventoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdLicenseStateQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/licenseState', params] as const
}

export function getOrganizationsOrganizationIdLicenseStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['licenseState']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdLicenseStateQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdLicenseStateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .licenseState.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdLicenseState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdLicenseStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['licenseState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdLicenseStateQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdLicenseState<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdLicenseStateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['licenseState']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdLicenseStateQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdLicensesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/licenses', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdLicensesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdLicensesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdLicensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdLicensesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdLicensesAssignSeatsMutationKey() {
  return ['organizations', '/organizations/{organizationId}/licenses/assignSeats', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdLicensesAssignSeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdLicensesAssignSeatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .licenses.assignSeats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdLicensesAssignSeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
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
  const mutationDefaults = getPostOrganizationsOrganizationIdLicensesAssignSeatsMutationOptions<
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

export function getPostOrganizationsOrganizationIdLicensesMoveSeatsMutationKey() {
  return ['organizations', '/organizations/{organizationId}/licenses/moveSeats', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdLicensesMoveSeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdLicensesMoveSeatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .licenses.moveSeats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdLicensesMoveSeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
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
  const mutationDefaults = getPostOrganizationsOrganizationIdLicensesMoveSeatsMutationOptions<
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

export function getPostOrganizationsOrganizationIdLicensesRenewSeatsMutationKey() {
  return ['organizations', '/organizations/{organizationId}/licenses/renewSeats', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdLicensesRenewSeatsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdLicensesRenewSeatsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .licenses.renewSeats.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdLicensesRenewSeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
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
  const mutationDefaults = getPostOrganizationsOrganizationIdLicensesRenewSeatsMutationOptions<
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

export function getOrganizationsOrganizationIdLicensesLicenseIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['licenses']>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/licenses/{licenseId}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdLicensesLicenseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['licenses']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdLicensesLicenseIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdLicensesLicenseIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .licenses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdLicensesLicenseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['licenses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdLicensesLicenseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdLicensesLicenseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdLicensesLicenseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['licenses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdLicensesLicenseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdLicensesLicenseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdNetworksQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/networks', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdNetworksQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdNetworksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .networks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdNetworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdNetworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdNetworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdNetworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdNetworksMutationKey() {
  return ['organizations', '/organizations/{organizationId}/networks', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdNetworksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdNetworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).networks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdNetworks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdNetworksMutationOptions<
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

export function getPostOrganizationsOrganizationIdNetworksCombineMutationKey() {
  return ['organizations', '/organizations/{organizationId}/networks/combine', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdNetworksCombineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['networks']['combine']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['networks']['combine']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdNetworksCombineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .networks.combine.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdNetworksCombine<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['networks']['combine']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['networks']['combine']['post']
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
  const mutationDefaults = getPostOrganizationsOrganizationIdNetworksCombineMutationOptions<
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

export function getOrganizationsOrganizationIdOpenapiSpecQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/openapiSpec', params] as const
}

export function getOrganizationsOrganizationIdOpenapiSpecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['openapiSpec']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdOpenapiSpecQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdOpenapiSpecQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .openapiSpec.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdOpenapiSpec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdOpenapiSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['openapiSpec']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdOpenapiSpecQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdOpenapiSpec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdOpenapiSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['openapiSpec']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdOpenapiSpecQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdSamlRolesQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/samlRoles', params] as const
}

export function getOrganizationsOrganizationIdSamlRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdSamlRolesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdSamlRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .samlRoles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdSamlRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSamlRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdSamlRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdSamlRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSamlRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdSamlRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdSamlRolesMutationKey() {
  return ['organizations', '/organizations/{organizationId}/samlRoles', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdSamlRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdSamlRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).samlRoles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdSamlRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdSamlRolesMutationOptions<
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

export function getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/samlRoles/{samlRoleId}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .samlRoles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdSamlRolesSamlRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdSamlRolesSamlRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdSamlRolesSamlRoleIdMutationKey() {
  return ['organizations', '/organizations/{organizationId}/samlRoles/{samlRoleId}', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdSamlRolesSamlRoleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdSamlRolesSamlRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .samlRoles(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdSamlRolesSamlRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdSamlRolesSamlRoleIdMutationOptions<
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

export function getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/security/intrusionSettings',
    params,
  ] as const
}

export function getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<
    ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .security.intrusionSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdSecurityIntrusionSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdSecurityIntrusionSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdSecurityIntrusionSettingsMutationKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/security/intrusionSettings',
    'PUT',
  ] as const
}

export function getPutOrganizationsOrganizationIdSecurityIntrusionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdSecurityIntrusionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .security.intrusionSettings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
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
    getPutOrganizationsOrganizationIdSecurityIntrusionSettingsMutationOptions<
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

export function getOrganizationsOrganizationIdSecurityEventsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/securityEvents',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdSecurityEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdSecurityEventsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdSecurityEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .securityEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdSecurityEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSecurityEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdSecurityEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdSecurityEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSecurityEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdSecurityEventsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdSnmpQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/snmp', params] as const
}

export function getOrganizationsOrganizationIdSnmpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['snmp']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdSnmpQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdSnmpQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .snmp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdSnmp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSnmpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['snmp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdSnmpQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdSnmp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdSnmpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['snmp']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdSnmpQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/thirdPartyVPNPeers', params] as const
}

export function getOrganizationsOrganizationIdThirdPartyVPNPeersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .thirdPartyVPNPeers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdThirdPartyVPNPeers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdThirdPartyVPNPeersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdThirdPartyVPNPeers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdThirdPartyVPNPeersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdThirdPartyVPNPeersMutationKey() {
  return ['organizations', '/organizations/{organizationId}/thirdPartyVPNPeers', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdThirdPartyVPNPeersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdThirdPartyVPNPeersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        .thirdPartyVPNPeers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdThirdPartyVPNPeers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdThirdPartyVPNPeersMutationOptions<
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

export function getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/uplinksLossAndLatency',
    params,
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdUplinksLossAndLatencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .uplinksLossAndLatency.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdUplinksLossAndLatency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdUplinksLossAndLatencyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdUplinksLossAndLatency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdUplinksLossAndLatencyQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdVpnFirewallRulesQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/vpnFirewallRules', params] as const
}

export function getOrganizationsOrganizationIdVpnFirewallRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdVpnFirewallRulesQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdVpnFirewallRulesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .vpnFirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdVpnFirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdVpnFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdVpnFirewallRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdVpnFirewallRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdVpnFirewallRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdVpnFirewallRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOrganizationsOrganizationIdVpnFirewallRulesMutationKey() {
  return ['organizations', '/organizations/{organizationId}/vpnFirewallRules', 'PUT'] as const
}

export function getPutOrganizationsOrganizationIdVpnFirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsOrganizationIdVpnFirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).vpnFirewallRules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsOrganizationIdVpnFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['vpnFirewallRules']['put']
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
  const mutationDefaults = getPutOrganizationsOrganizationIdVpnFirewallRulesMutationOptions<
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
