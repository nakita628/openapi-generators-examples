import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetDevicesSerialCameraAnalyticsLiveKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/analytics/live', params] as const
}

export function useGetDevicesSerialCameraAnalyticsLive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsLiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.live.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraAnalyticsLive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsLiveKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.live.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesSerialCameraAnalyticsOverviewKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/camera/analytics/overview', params, keyArgs] as const
}

export function useGetDevicesSerialCameraAnalyticsOverview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsOverviewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraAnalyticsOverview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsOverviewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesSerialCameraAnalyticsRecentKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/camera/analytics/recent', params, keyArgs] as const
}

export function useGetDevicesSerialCameraAnalyticsRecent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsRecentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraAnalyticsRecent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsRecentKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.recent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesSerialCameraAnalyticsZonesKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/analytics/zones', params] as const
}

export function useGetDevicesSerialCameraAnalyticsZones<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsZonesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.zones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraAnalyticsZones<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsZonesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.zones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesSerialCameraAnalyticsZonesZoneIdHistoryKey(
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

export function useGetDevicesSerialCameraAnalyticsZonesZoneIdHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.devices>['camera']['analytics']['zones']
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsZonesZoneIdHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.zones(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraAnalyticsZonesZoneIdHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.devices>['camera']['analytics']['zones']
      >['history']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraAnalyticsZonesZoneIdHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.analytics.zones(params2)
          .history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesSerialCameraQualityAndRetentionSettingsKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/qualityAndRetentionSettings', params] as const
}

export function useGetDevicesSerialCameraQualityAndRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraQualityAndRetentionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.qualityAndRetentionSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraQualityAndRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraQualityAndRetentionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.qualityAndRetentionSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDevicesSerialCameraQualityAndRetentionSettingsKey() {
  return ['devices', '/devices/{serial}/camera/qualityAndRetentionSettings', 'PUT'] as const
}

export function usePutDevicesSerialCameraQualityAndRetentionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDevicesSerialCameraQualityAndRetentionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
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
              ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .devices(params)
          .camera.qualityAndRetentionSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesSerialCameraVideoSettingsKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/camera/video/settings', params] as const
}

export function useGetDevicesSerialCameraVideoSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraVideoSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.video.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCameraVideoSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCameraVideoSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .camera.video.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDevicesSerialCameraVideoSettingsKey() {
  return ['devices', '/devices/{serial}/camera/video/settings', 'PUT'] as const
}

export function usePutDevicesSerialCameraVideoSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['camera']['video']['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDevicesSerialCameraVideoSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['camera']['video']['settings']['put']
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
              ReturnType<typeof client.devices>['camera']['video']['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.devices>['camera']['video']['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .devices(params)
          .camera.video.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesSerialCellularGatewaySettingsKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{serial}/cellularGateway/settings', params] as const
}

export function useGetDevicesSerialCellularGatewaySettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCellularGatewaySettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .cellularGateway.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCellularGatewaySettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCellularGatewaySettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .cellularGateway.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDevicesSerialCellularGatewaySettingsKey() {
  return ['devices', '/devices/{serial}/cellularGateway/settings', 'PUT'] as const
}

export function usePutDevicesSerialCellularGatewaySettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDevicesSerialCellularGatewaySettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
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
              ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.devices>['cellularGateway']['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .devices(params)
          .cellularGateway.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesSerialCellularGatewaySettingsPortForwardingRulesKey(
  params: Parameters<typeof client.devices>[0],
) {
  return [
    'devices',
    '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    params,
  ] as const
}

export function useGetDevicesSerialCellularGatewaySettingsPortForwardingRules<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['cellularGateway']['settings']['portForwardingRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCellularGatewaySettingsPortForwardingRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .cellularGateway.settings.portForwardingRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialCellularGatewaySettingsPortForwardingRules<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['cellularGateway']['settings']['portForwardingRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialCellularGatewaySettingsPortForwardingRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .cellularGateway.settings.portForwardingRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDevicesSerialCellularGatewaySettingsPortForwardingRulesKey() {
  return [
    'devices',
    '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDevicesSerialCellularGatewaySettingsPortForwardingRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                typeof client.devices
              >['cellularGateway']['settings']['portForwardingRules']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.devices
              >['cellularGateway']['settings']['portForwardingRules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .devices(params)
          .cellularGateway.settings.portForwardingRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesSerialClientsKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/clients', params, keyArgs] as const
}

export function useGetDevicesSerialClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.devices(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.devices(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDevicesSerialSwitchPortsCycleKey() {
  return ['devices', '/devices/{serial}/switch/ports/cycle', 'POST'] as const
}

export function usePostDevicesSerialSwitchPortsCycle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDevicesSerialSwitchPortsCycleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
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
              ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .devices(params)
          .switch.ports.cycle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDevicesSerialSwitchPortStatusesKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/switchPortStatuses', params, keyArgs] as const
}

export function useGetDevicesSerialSwitchPortStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialSwitchPortStatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.devices(params).switchPortStatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialSwitchPortStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialSwitchPortStatusesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.devices(params).switchPortStatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDevicesSerialSwitchPortStatusesPacketsKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/switchPortStatuses/packets', params, keyArgs] as const
}

export function useGetDevicesSerialSwitchPortStatusesPackets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialSwitchPortStatusesPacketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .switchPortStatuses.packets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDevicesSerialSwitchPortStatusesPackets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDevicesSerialSwitchPortStatusesPacketsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .devices(params)
          .switchPortStatuses.packets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDevicesSerialWirelessBluetoothSettingsKey() {
  return ['devices', '/devices/{serial}/wireless/bluetooth/settings', 'PUT'] as const
}

export function usePutDevicesSerialWirelessBluetoothSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDevicesSerialWirelessBluetoothSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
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
              ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.devices>['wireless']['bluetooth']['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .devices(params)
          .wireless.bluetooth.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}', params] as const
}

export function useGetNetworksNetworkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdKey() {
  return ['networks', '/networks/{networkId}', 'PUT'] as const
}

export function usePutNetworksNetworkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdKey() {
  return ['networks', '/networks/{networkId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.networks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdAccessPoliciesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/accessPolicies', params] as const
}

export function useGetNetworksNetworkIdAccessPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['accessPolicies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAccessPoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).accessPolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdAccessPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['accessPolicies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAccessPoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).accessPolicies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdAirMarshalKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/airMarshal', params, keyArgs] as const
}

export function useGetNetworksNetworkIdAirMarshal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAirMarshalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).airMarshal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdAirMarshal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAirMarshalKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).airMarshal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdAlertSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/alertSettings', params] as const
}

export function useGetNetworksNetworkIdAlertSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAlertSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).alertSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdAlertSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAlertSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).alertSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdAlertSettingsKey() {
  return ['networks', '/networks/{networkId}/alertSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdAlertSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdAlertSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .alertSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdApplianceFirewallInboundFirewallRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    params,
  ] as const
}

export function useGetNetworksNetworkIdApplianceFirewallInboundFirewallRules<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdApplianceFirewallInboundFirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .appliance.firewall.inboundFirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdApplianceFirewallInboundFirewallRules<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdApplianceFirewallInboundFirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .appliance.firewall.inboundFirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdApplianceFirewallInboundFirewallRulesKey() {
  return [
    'networks',
    '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdApplianceFirewallInboundFirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['put']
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
                typeof client.networks
              >['appliance']['firewall']['inboundFirewallRules']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.networks
              >['appliance']['firewall']['inboundFirewallRules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .appliance.firewall.inboundFirewallRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdAppliancePortsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/appliancePorts', params] as const
}

export function useGetNetworksNetworkIdAppliancePorts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['appliancePorts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAppliancePortsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).appliancePorts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdAppliancePorts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['appliancePorts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAppliancePortsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).appliancePorts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdAppliancePortsAppliancePortIdKey(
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

export function useGetNetworksNetworkIdAppliancePortsAppliancePortId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAppliancePortsAppliancePortIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .appliancePorts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdAppliancePortsAppliancePortId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdAppliancePortsAppliancePortIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .appliancePorts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdAppliancePortsAppliancePortIdKey() {
  return ['networks', '/networks/{networkId}/appliancePorts/{appliancePortId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdAppliancePortsAppliancePortId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdAppliancePortsAppliancePortIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .appliancePorts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdBindKey() {
  return ['networks', '/networks/{networkId}/bind', 'POST'] as const
}

export function usePostNetworksNetworkIdBind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['bind']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['bind']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdBindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['bind']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['bind']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['bind']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['bind']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).bind.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdBluetoothClientsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/bluetoothClients', params, keyArgs] as const
}

export function useGetNetworksNetworkIdBluetoothClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdBluetoothClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).bluetoothClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdBluetoothClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdBluetoothClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).bluetoothClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdBluetoothClientsBluetoothClientIdKey(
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

export function useGetNetworksNetworkIdBluetoothClientsBluetoothClientId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdBluetoothClientsBluetoothClientIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .bluetoothClients(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdBluetoothClientsBluetoothClientId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdBluetoothClientsBluetoothClientIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .bluetoothClients(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdBluetoothSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/bluetoothSettings', params] as const
}

export function useGetNetworksNetworkIdBluetoothSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdBluetoothSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).bluetoothSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdBluetoothSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdBluetoothSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).bluetoothSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdBluetoothSettingsKey() {
  return ['networks', '/networks/{networkId}/bluetoothSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdBluetoothSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdBluetoothSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .bluetoothSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdCameraQualityRetentionProfilesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/camera/qualityRetentionProfiles', params] as const
}

export function useGetNetworksNetworkIdCameraQualityRetentionProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCameraQualityRetentionProfilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdCameraQualityRetentionProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCameraQualityRetentionProfilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdCameraQualityRetentionProfilesKey() {
  return ['networks', '/networks/{networkId}/camera/qualityRetentionProfiles', 'POST'] as const
}

export function usePostNetworksNetworkIdCameraQualityRetentionProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdCameraQualityRetentionProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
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
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey(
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

export function useGetNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey() {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey() {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .camera.qualityRetentionProfiles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdCameraSchedulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/camera/schedules', params] as const
}

export function useGetNetworksNetworkIdCameraSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['camera']['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCameraSchedulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).camera.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdCameraSchedules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['camera']['schedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCameraSchedulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).camera.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdCamerasSerialSnapshotKey() {
  return ['networks', '/networks/{networkId}/cameras/{serial}/snapshot', 'POST'] as const
}

export function usePostNetworksNetworkIdCamerasSerialSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['cameras']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdCamerasSerialSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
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
              ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['cameras']>['snapshot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .cameras(params2)
          .snapshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdCamerasSerialVideoLinkKey(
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

export function useGetNetworksNetworkIdCamerasSerialVideoLink<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCamerasSerialVideoLinkKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .cameras(params2)
          .videoLink.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdCamerasSerialVideoLink<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCamerasSerialVideoLinkKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .cameras(params2)
          .videoLink.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdCellularFirewallRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/cellularFirewallRules', params] as const
}

export function useGetNetworksNetworkIdCellularFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCellularFirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .cellularFirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdCellularFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdCellularFirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .cellularFirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdCellularFirewallRulesKey() {
  return ['networks', '/networks/{networkId}/cellularFirewallRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdCellularFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdCellularFirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['cellularFirewallRules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .cellularFirewallRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients', params, keyArgs] as const
}

export function useGetNetworksNetworkIdClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClients<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsConnectionStatsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients/connectionStats', params, keyArgs] as const
}

export function useGetNetworksNetworkIdClientsConnectionStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsConnectionStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients.connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsConnectionStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsConnectionStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients.connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsLatencyStatsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients/latencyStats', params, keyArgs] as const
}

export function useGetNetworksNetworkIdClientsLatencyStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsLatencyStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients.latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsLatencyStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsLatencyStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients.latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdClientsProvisionKey() {
  return ['networks', '/networks/{networkId}/clients/provision', 'POST'] as const
}

export function usePostNetworksNetworkIdClientsProvision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdClientsProvisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['provision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['clients']['provision']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['clients']['provision']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .clients.provision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return ['networks', '/networks/{networkId}/clients/{clientId}', params, params2] as const
}

export function useGetNetworksNetworkIdClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).clients(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).clients(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdConnectionStatsKey(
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

export function useGetNetworksNetworkIdClientsClientIdConnectionStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdConnectionStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdConnectionStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdConnectionStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdEventsKey(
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

export function useGetNetworksNetworkIdClientsClientIdEvents<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdEventsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdEvents<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdEventsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdLatencyHistoryKey(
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

export function useGetNetworksNetworkIdClientsClientIdLatencyHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdLatencyHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .latencyHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdLatencyHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdLatencyHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .latencyHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdLatencyStatsKey(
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

export function useGetNetworksNetworkIdClientsClientIdLatencyStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdLatencyStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdLatencyStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdLatencyStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdPolicyKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
) {
  return ['networks', '/networks/{networkId}/clients/{clientId}/policy', params, params2] as const
}

export function useGetNetworksNetworkIdClientsClientIdPolicy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdPolicy<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdPolicyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdClientsClientIdPolicyKey() {
  return ['networks', '/networks/{networkId}/clients/{clientId}/policy', 'PUT'] as const
}

export function usePutNetworksNetworkIdClientsClientIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdClientsClientIdPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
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
              ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdSplashAuthorizationStatusKey(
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

export function useGetNetworksNetworkIdClientsClientIdSplashAuthorizationStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['splashAuthorizationStatus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdSplashAuthorizationStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .splashAuthorizationStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdSplashAuthorizationStatus<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['splashAuthorizationStatus']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdSplashAuthorizationStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .splashAuthorizationStatus.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdClientsClientIdSplashAuthorizationStatusKey() {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/splashAuthorizationStatus',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['clients']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdClientsClientIdSplashAuthorizationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.networks>['clients']
              >['splashAuthorizationStatus']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['clients']
              >['splashAuthorizationStatus']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .splashAuthorizationStatus.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdClientsClientIdUsageHistoryKey(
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

export function useGetNetworksNetworkIdClientsClientIdUsageHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdUsageHistoryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .usageHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdClientsClientIdUsageHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdClientsClientIdUsageHistoryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .clients(params2)
          .usageHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdConnectionStatsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/connectionStats', params, keyArgs] as const
}

export function useGetNetworksNetworkIdConnectionStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdConnectionStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdConnectionStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdConnectionStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdContentFilteringKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/contentFiltering', params] as const
}

export function useGetNetworksNetworkIdContentFiltering<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdContentFilteringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).contentFiltering.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdContentFiltering<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdContentFilteringKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).contentFiltering.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdContentFilteringKey() {
  return ['networks', '/networks/{networkId}/contentFiltering', 'PUT'] as const
}

export function usePutNetworksNetworkIdContentFiltering<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdContentFilteringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .contentFiltering.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdContentFilteringCategoriesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/contentFiltering/categories', params] as const
}

export function useGetNetworksNetworkIdContentFilteringCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdContentFilteringCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .contentFiltering.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdContentFilteringCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdContentFilteringCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['contentFiltering']['categories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .contentFiltering.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}/devices', params] as const
}

export function useGetNetworksNetworkIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdDevicesClaimKey() {
  return ['networks', '/networks/{networkId}/devices/claim', 'POST'] as const
}

export function usePostNetworksNetworkIdDevicesClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdDevicesClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['devices']['claim']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .devices.claim.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesConnectionStatsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/devices/connectionStats', params, keyArgs] as const
}

export function useGetNetworksNetworkIdDevicesConnectionStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesConnectionStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices.connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesConnectionStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesConnectionStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices.connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesLatencyStatsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/devices/latencyStats', params, keyArgs] as const
}

export function useGetNetworksNetworkIdDevicesLatencyStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesLatencyStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices.latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesLatencyStats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesLatencyStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices.latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return ['networks', '/networks/{networkId}/devices/{serial}', params, params2] as const
}

export function useGetNetworksNetworkIdDevicesSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).devices(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).devices(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdDevicesSerialKey() {
  return ['networks', '/networks/{networkId}/devices/{serial}', 'PUT'] as const
}

export function usePutNetworksNetworkIdDevicesSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdDevicesSerialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['devices']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialConnectionStatsKey(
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

export function useGetNetworksNetworkIdDevicesSerialConnectionStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialConnectionStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerialConnectionStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialConnectionStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .connectionStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialLatencyStatsKey(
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

export function useGetNetworksNetworkIdDevicesSerialLatencyStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialLatencyStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerialLatencyStats<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialLatencyStatsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialLossAndLatencyHistoryKey(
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

export function useGetNetworksNetworkIdDevicesSerialLossAndLatencyHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialLossAndLatencyHistoryKey(
            params,
            params2,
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
            ReturnType<
              ReturnType<typeof client.networks>['devices']
            >['lossAndLatencyHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .lossAndLatencyHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerialLossAndLatencyHistory<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialLossAndLatencyHistoryKey(
            params,
            params2,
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
            ReturnType<
              ReturnType<typeof client.networks>['devices']
            >['lossAndLatencyHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .lossAndLatencyHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialPerformanceKey(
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

export function useGetNetworksNetworkIdDevicesSerialPerformance<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialPerformanceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .performance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerialPerformance<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialPerformanceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .performance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdDevicesSerialRebootKey() {
  return ['networks', '/networks/{networkId}/devices/{serial}/reboot', 'POST'] as const
}

export function usePostNetworksNetworkIdDevicesSerialReboot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdDevicesSerialRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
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
              ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .reboot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdDevicesSerialRemoveKey() {
  return ['networks', '/networks/{networkId}/devices/{serial}/remove', 'POST'] as const
}

export function usePostNetworksNetworkIdDevicesSerialRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdDevicesSerialRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialUplinkKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['devices']>[0],
) {
  return ['networks', '/networks/{networkId}/devices/{serial}/uplink', params, params2] as const
}

export function useGetNetworksNetworkIdDevicesSerialUplink<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialUplinkKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .uplink.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerialUplink<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialUplinkKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .uplink.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdDevicesSerialWirelessStatusKey(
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

export function useGetNetworksNetworkIdDevicesSerialWirelessStatus<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialWirelessStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .wireless.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdDevicesSerialWirelessStatus<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdDevicesSerialWirelessStatusKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .devices(params2)
          .wireless.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdEventsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/events', params, keyArgs] as const
}

export function useGetNetworksNetworkIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdEventsEventTypesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/events/eventTypes', params] as const
}

export function useGetNetworksNetworkIdEventsEventTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['events']['eventTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdEventsEventTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).events.eventTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdEventsEventTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['events']['eventTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdEventsEventTypesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).events.eventTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdFailedConnectionsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/failedConnections', params, keyArgs] as const
}

export function useGetNetworksNetworkIdFailedConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFailedConnectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).failedConnections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdFailedConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFailedConnectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).failedConnections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdFirewalledServicesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/firewalledServices', params] as const
}

export function useGetNetworksNetworkIdFirewalledServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['firewalledServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFirewalledServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).firewalledServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdFirewalledServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['firewalledServices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFirewalledServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).firewalledServices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdFirewalledServicesServiceKey(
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

export function useGetNetworksNetworkIdFirewalledServicesService<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFirewalledServicesServiceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .firewalledServices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdFirewalledServicesService<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFirewalledServicesServiceKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .firewalledServices(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdFirewalledServicesServiceKey() {
  return ['networks', '/networks/{networkId}/firewalledServices/{service}', 'PUT'] as const
}

export function usePutNetworksNetworkIdFirewalledServicesService<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdFirewalledServicesServiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .firewalledServices(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdFloorPlansKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/floorPlans', params] as const
}

export function useGetNetworksNetworkIdFloorPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFloorPlansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).floorPlans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdFloorPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFloorPlansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).floorPlans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdFloorPlansKey() {
  return ['networks', '/networks/{networkId}/floorPlans', 'POST'] as const
}

export function usePostNetworksNetworkIdFloorPlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdFloorPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).floorPlans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdFloorPlansFloorPlanIdKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
) {
  return ['networks', '/networks/{networkId}/floorPlans/{floorPlanId}', params, params2] as const
}

export function useGetNetworksNetworkIdFloorPlansFloorPlanId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFloorPlansFloorPlanIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).floorPlans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdFloorPlansFloorPlanId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdFloorPlansFloorPlanIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).floorPlans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdFloorPlansFloorPlanIdKey() {
  return ['networks', '/networks/{networkId}/floorPlans/{floorPlanId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdFloorPlansFloorPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdFloorPlansFloorPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .floorPlans(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdFloorPlansFloorPlanIdKey() {
  return ['networks', '/networks/{networkId}/floorPlans/{floorPlanId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdFloorPlansFloorPlanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['floorPlans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdFloorPlansFloorPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['floorPlans']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .floorPlans(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdL3FirewallRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/l3FirewallRules', params] as const
}

export function useGetNetworksNetworkIdL3FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdL3FirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).l3FirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdL3FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdL3FirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).l3FirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdL3FirewallRulesKey() {
  return ['networks', '/networks/{networkId}/l3FirewallRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdL3FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdL3FirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .l3FirewallRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdL7FirewallRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/l7FirewallRules', params] as const
}

export function useGetNetworksNetworkIdL7FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdL7FirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).l7FirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdL7FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdL7FirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).l7FirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdL7FirewallRulesKey() {
  return ['networks', '/networks/{networkId}/l7FirewallRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdL7FirewallRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdL7FirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .l7FirewallRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdL7FirewallRulesApplicationCategoriesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return [
    'networks',
    '/networks/{networkId}/l7FirewallRules/applicationCategories',
    params,
  ] as const
}

export function useGetNetworksNetworkIdL7FirewallRulesApplicationCategories<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdL7FirewallRulesApplicationCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .l7FirewallRules.applicationCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdL7FirewallRulesApplicationCategories<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdL7FirewallRulesApplicationCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .l7FirewallRules.applicationCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdLatencyStatsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/latencyStats', params, keyArgs] as const
}

export function useGetNetworksNetworkIdLatencyStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdLatencyStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdLatencyStats<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdLatencyStatsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).latencyStats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdMerakiAuthUsersKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/merakiAuthUsers', params] as const
}

export function useGetNetworksNetworkIdMerakiAuthUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdMerakiAuthUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).merakiAuthUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdMerakiAuthUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdMerakiAuthUsersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).merakiAuthUsers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdKey(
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

export function useGetNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .merakiAuthUsers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdMerakiAuthUsersMerakiAuthUserId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .merakiAuthUsers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdOneToManyNatRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/oneToManyNatRules', params] as const
}

export function useGetNetworksNetworkIdOneToManyNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdOneToManyNatRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).oneToManyNatRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdOneToManyNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdOneToManyNatRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).oneToManyNatRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdOneToManyNatRulesKey() {
  return ['networks', '/networks/{networkId}/oneToManyNatRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdOneToManyNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdOneToManyNatRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .oneToManyNatRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdOneToOneNatRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/oneToOneNatRules', params] as const
}

export function useGetNetworksNetworkIdOneToOneNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdOneToOneNatRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).oneToOneNatRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdOneToOneNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdOneToOneNatRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).oneToOneNatRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdOneToOneNatRulesKey() {
  return ['networks', '/networks/{networkId}/oneToOneNatRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdOneToOneNatRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdOneToOneNatRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .oneToOneNatRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdPiiPiiKeysKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/piiKeys', params, keyArgs] as const
}

export function useGetNetworksNetworkIdPiiPiiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiPiiKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.piiKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdPiiPiiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiPiiKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.piiKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdPiiRequestsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/pii/requests', params] as const
}

export function useGetNetworksNetworkIdPiiRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdPiiRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdPiiRequestsKey() {
  return ['networks', '/networks/{networkId}/pii/requests', 'POST'] as const
}

export function usePostNetworksNetworkIdPiiRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdPiiRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .pii.requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdPiiRequestsRequestIdKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
) {
  return ['networks', '/networks/{networkId}/pii/requests/{requestId}', params, params2] as const
}

export function useGetNetworksNetworkIdPiiRequestsRequestId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .pii.requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdPiiRequestsRequestId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .pii.requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdPiiRequestsRequestIdKey() {
  return ['networks', '/networks/{networkId}/pii/requests/{requestId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdPiiRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdPiiRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .pii.requests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdPiiSmDevicesForKeyKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/smDevicesForKey', params, keyArgs] as const
}

export function useGetNetworksNetworkIdPiiSmDevicesForKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiSmDevicesForKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.smDevicesForKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdPiiSmDevicesForKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiSmDevicesForKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.smDevicesForKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdPiiSmOwnersForKeyKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/smOwnersForKey', params, keyArgs] as const
}

export function useGetNetworksNetworkIdPiiSmOwnersForKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiSmOwnersForKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.smOwnersForKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdPiiSmOwnersForKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPiiSmOwnersForKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).pii.smOwnersForKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdPortForwardingRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/portForwardingRules', params] as const
}

export function useGetNetworksNetworkIdPortForwardingRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPortForwardingRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).portForwardingRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdPortForwardingRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdPortForwardingRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).portForwardingRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdPortForwardingRulesKey() {
  return ['networks', '/networks/{networkId}/portForwardingRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdPortForwardingRules<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdPortForwardingRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['portForwardingRules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .portForwardingRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSecurityIntrusionSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/security/intrusionSettings', params] as const
}

export function useGetNetworksNetworkIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['intrusionSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSecurityIntrusionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .security.intrusionSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['intrusionSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSecurityIntrusionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .security.intrusionSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSecurityIntrusionSettingsKey() {
  return ['networks', '/networks/{networkId}/security/intrusionSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSecurityIntrusionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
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
              ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['security']['intrusionSettings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .security.intrusionSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSecurityMalwareSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/security/malwareSettings', params] as const
}

export function useGetNetworksNetworkIdSecurityMalwareSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['malwareSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSecurityMalwareSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .security.malwareSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSecurityMalwareSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['security']['malwareSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSecurityMalwareSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .security.malwareSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSecurityMalwareSettingsKey() {
  return ['networks', '/networks/{networkId}/security/malwareSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdSecurityMalwareSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['security']['malwareSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['security']['malwareSettings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSecurityMalwareSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['security']['malwareSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['security']['malwareSettings']['put']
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
              ReturnType<typeof client.networks>['security']['malwareSettings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['security']['malwareSettings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .security.malwareSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSecurityEventsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/securityEvents', params, keyArgs] as const
}

export function useGetNetworksNetworkIdSecurityEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSecurityEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).securityEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSecurityEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSecurityEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).securityEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSiteToSiteVpnKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/siteToSiteVpn', params] as const
}

export function useGetNetworksNetworkIdSiteToSiteVpn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSiteToSiteVpnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).siteToSiteVpn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSiteToSiteVpn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSiteToSiteVpnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).siteToSiteVpn.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSiteToSiteVpnKey() {
  return ['networks', '/networks/{networkId}/siteToSiteVpn', 'PUT'] as const
}

export function usePutNetworksNetworkIdSiteToSiteVpn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSiteToSiteVpnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .siteToSiteVpn.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSmBypassActivationLockAttemptsKey() {
  return ['networks', '/networks/{networkId}/sm/bypassActivationLockAttempts', 'POST'] as const
}

export function usePostNetworksNetworkIdSmBypassActivationLockAttempts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSmBypassActivationLockAttemptsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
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
              ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.bypassActivationLockAttempts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdKey(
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

export function useGetNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.bypassActivationLockAttempts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmBypassActivationLockAttemptsAttemptId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.bypassActivationLockAttempts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSmDeviceFieldsKey() {
  return ['networks', '/networks/{networkId}/sm/device/fields', 'PUT'] as const
}

export function usePutNetworksNetworkIdSmDeviceFields<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSmDeviceFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['device']['fields']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.device.fields.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSmDeviceWipeKey() {
  return ['networks', '/networks/{networkId}/sm/device/wipe', 'PUT'] as const
}

export function usePutNetworksNetworkIdSmDeviceWipe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSmDeviceWipeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['device']['wipe']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.device.wipe.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsKey() {
  return ['networks', '/networks/{networkId}/sm/device/{deviceId}/refreshDetails', 'POST'] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['device']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSmDeviceDeviceIdRefreshDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['device']>['refreshDetails']['post']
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
              ReturnType<
                ReturnType<typeof client.networks>['sm']['device']
              >['refreshDetails']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['sm']['device']
              >['refreshDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.device(params2)
          .refreshDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDevicesKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/devices', params, keyArgs] as const
}

export function useGetNetworksNetworkIdSmDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSmDevicesCheckinKey() {
  return ['networks', '/networks/{networkId}/sm/devices/checkin', 'PUT'] as const
}

export function usePutNetworksNetworkIdSmDevicesCheckin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSmDevicesCheckinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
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
              ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.devices.checkin.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSmDevicesTagsKey() {
  return ['networks', '/networks/{networkId}/sm/devices/tags', 'PUT'] as const
}

export function usePutNetworksNetworkIdSmDevicesTags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSmDevicesTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['tags']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['devices']['tags']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.devices.tags.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSmDevicesDeviceIdUnenrollKey() {
  return ['networks', '/networks/{networkId}/sm/devices/{deviceId}/unenroll', 'POST'] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSmDevicesDeviceIdUnenrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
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
              ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['sm']['devices']>['unenroll']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.devices(params2)
          .unenroll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmProfilesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/sm/profiles', params] as const
}

export function useGetNetworksNetworkIdSmProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmProfilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['profiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmProfilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmTargetGroupsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/targetGroups', params, keyArgs] as const
}

export function useGetNetworksNetworkIdSmTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmTargetGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.targetGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmTargetGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.targetGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSmTargetGroupsKey() {
  return ['networks', '/networks/{networkId}/sm/targetGroups', 'POST'] as const
}

export function usePostNetworksNetworkIdSmTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSmTargetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['targetGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.targetGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmTargetGroupsTargetGroupIdKey(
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

export function useGetNetworksNetworkIdSmTargetGroupsTargetGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmTargetGroupsTargetGroupIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.targetGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmTargetGroupsTargetGroupId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmTargetGroupsTargetGroupIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.targetGroups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSmTargetGroupsTargetGroupIdKey() {
  return ['networks', '/networks/{networkId}/sm/targetGroups/{targetGroupId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdSmTargetGroupsTargetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSmTargetGroupsTargetGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.targetGroups(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdSmTargetGroupsTargetGroupIdKey() {
  return ['networks', '/networks/{networkId}/sm/targetGroups/{targetGroupId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdSmTargetGroupsTargetGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdSmTargetGroupsTargetGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.targetGroups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmUserUserIdDeviceProfilesKey(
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

export function useGetNetworksNetworkIdSmUserUserIdDeviceProfiles<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmUserUserIdDeviceProfilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.user(params2)
          .deviceProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmUserUserIdDeviceProfiles<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmUserUserIdDeviceProfilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.user(params2)
          .deviceProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmUserUserIdSoftwaresKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']['user']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/user/{userId}/softwares', params, params2] as const
}

export function useGetNetworksNetworkIdSmUserUserIdSoftwares<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmUserUserIdSoftwaresKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.user(params2)
          .softwares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmUserUserIdSoftwares<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmUserUserIdSoftwaresKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm.user(params2)
          .softwares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmUsersKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/users', params, keyArgs] as const
}

export function useGetNetworksNetworkIdSmUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdCellularUsageHistoryKey(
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

export function useGetNetworksNetworkIdSmDeviceIdCellularUsageHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdCellularUsageHistoryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .cellularUsageHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdCellularUsageHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdCellularUsageHistoryKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .cellularUsageHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdCertsKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/certs', params, params2] as const
}

export function useGetNetworksNetworkIdSmDeviceIdCerts<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdCertsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm(params2).certs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdCerts<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdCertsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).sm(params2).certs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdDeviceProfilesKey(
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

export function useGetNetworksNetworkIdSmDeviceIdDeviceProfiles<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdDeviceProfilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .deviceProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdDeviceProfiles<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdDeviceProfilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .deviceProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdNetworkAdaptersKey(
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

export function useGetNetworksNetworkIdSmDeviceIdNetworkAdapters<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdNetworkAdaptersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .networkAdapters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdNetworkAdapters<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdNetworkAdaptersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .networkAdapters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdRestrictionsKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/restrictions', params, params2] as const
}

export function useGetNetworksNetworkIdSmDeviceIdRestrictions<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdRestrictionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .restrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdRestrictions<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdRestrictionsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .restrictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdSecurityCentersKey(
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

export function useGetNetworksNetworkIdSmDeviceIdSecurityCenters<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdSecurityCentersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .securityCenters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdSecurityCenters<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdSecurityCentersKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .securityCenters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdSoftwaresKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/softwares', params, params2] as const
}

export function useGetNetworksNetworkIdSmDeviceIdSoftwares<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdSoftwaresKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .softwares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdSoftwares<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdSoftwaresKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .softwares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmDeviceIdWlanListsKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['sm']>[0],
) {
  return ['networks', '/networks/{networkId}/sm/{deviceId}/wlanLists', params, params2] as const
}

export function useGetNetworksNetworkIdSmDeviceIdWlanLists<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdWlanListsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .wlanLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmDeviceIdWlanLists<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmDeviceIdWlanListsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .wlanLists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSnmpSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/snmpSettings', params] as const
}

export function useGetNetworksNetworkIdSnmpSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['snmpSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSnmpSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).snmpSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSnmpSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['snmpSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSnmpSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).snmpSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSplashLoginAttemptsKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/splashLoginAttempts', params, keyArgs] as const
}

export function useGetNetworksNetworkIdSplashLoginAttempts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSplashLoginAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).splashLoginAttempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSplashLoginAttempts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSplashLoginAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).splashLoginAttempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSplitKey() {
  return ['networks', '/networks/{networkId}/split', 'POST'] as const
}

export function usePostNetworksNetworkIdSplit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['split']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['split']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSplitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['split']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['split']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['split']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.networks>['split']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['split']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).split.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSsidsKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}/ssids', params] as const
}

export function useGetNetworksNetworkIdSsids<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['ssids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).ssids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSsids<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['ssids']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).ssids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSsidsNumberKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
) {
  return ['networks', '/networks/{networkId}/ssids/{number}', params, params2] as const
}

export function useGetNetworksNetworkIdSsidsNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).ssids(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSsidsNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).ssids(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSsidsNumberKey() {
  return ['networks', '/networks/{networkId}/ssids/{number}', 'PUT'] as const
}

export function usePutNetworksNetworkIdSsidsNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSsidsNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSsidsNumberL3FirewallRulesKey(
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

export function useGetNetworksNetworkIdSsidsNumberL3FirewallRules<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsNumberL3FirewallRulesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .l3FirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSsidsNumberL3FirewallRules<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsNumberL3FirewallRulesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .l3FirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSsidsNumberL3FirewallRulesKey() {
  return ['networks', '/networks/{networkId}/ssids/{number}/l3FirewallRules', 'PUT'] as const
}

export function usePutNetworksNetworkIdSsidsNumberL3FirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSsidsNumberL3FirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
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
              ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .l3FirewallRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSsidsNumberSplashSettingsKey(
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

export function useGetNetworksNetworkIdSsidsNumberSplashSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsNumberSplashSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .splashSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSsidsNumberSplashSettings<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSsidsNumberSplashSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .splashSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSsidsNumberSplashSettingsKey() {
  return ['networks', '/networks/{networkId}/ssids/{number}/splashSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdSsidsNumberSplashSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['ssids']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSsidsNumberSplashSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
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
              ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .ssids(params2)
          .splashSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdStaticRoutesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/staticRoutes', params] as const
}

export function useGetNetworksNetworkIdStaticRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdStaticRoutesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).staticRoutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdStaticRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdStaticRoutesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).staticRoutes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdStaticRoutesKey() {
  return ['networks', '/networks/{networkId}/staticRoutes', 'POST'] as const
}

export function usePostNetworksNetworkIdStaticRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdStaticRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .staticRoutes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdStaticRoutesStaticRouteIdKey(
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

export function useGetNetworksNetworkIdStaticRoutesStaticRouteId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdStaticRoutesStaticRouteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .staticRoutes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdStaticRoutesStaticRouteId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdStaticRoutesStaticRouteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .staticRoutes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdStaticRoutesStaticRouteIdKey() {
  return ['networks', '/networks/{networkId}/staticRoutes/{staticRouteId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdStaticRoutesStaticRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdStaticRoutesStaticRouteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .staticRoutes(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdStaticRoutesStaticRouteIdKey() {
  return ['networks', '/networks/{networkId}/staticRoutes/{staticRouteId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdStaticRoutesStaticRouteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdStaticRoutesStaticRouteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .staticRoutes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwapWarmSpareKey() {
  return ['networks', '/networks/{networkId}/swapWarmSpare', 'POST'] as const
}

export function usePostNetworksNetworkIdSwapWarmSpare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwapWarmSpareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['swapWarmSpare']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['swapWarmSpare']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .swapWarmSpare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchLinkAggregationsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/linkAggregations', params] as const
}

export function useGetNetworksNetworkIdSwitchLinkAggregations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchLinkAggregationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.linkAggregations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchLinkAggregations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchLinkAggregationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.linkAggregations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwitchLinkAggregationsKey() {
  return ['networks', '/networks/{networkId}/switch/linkAggregations', 'POST'] as const
}

export function usePostNetworksNetworkIdSwitchLinkAggregations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwitchLinkAggregationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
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
              ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['linkAggregations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.linkAggregations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.linkAggregations(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/linkAggregations/{linkAggregationId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdSwitchLinkAggregationsLinkAggregationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.linkAggregations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchPortSchedulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/portSchedules', params] as const
}

export function useGetNetworksNetworkIdSwitchPortSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchPortSchedulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.portSchedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchPortSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchPortSchedulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.portSchedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwitchPortSchedulesKey() {
  return ['networks', '/networks/{networkId}/switch/portSchedules', 'POST'] as const
}

export function usePostNetworksNetworkIdSwitchPortSchedules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['portSchedules']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwitchPortSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['portSchedules']['post']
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
              ReturnType<typeof client.networks>['switch']['portSchedules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['portSchedules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.portSchedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchPortSchedulesPortScheduleIdKey() {
  return ['networks', '/networks/{networkId}/switch/portSchedules/{portScheduleId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdSwitchPortSchedulesPortScheduleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchPortSchedulesPortScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.portSchedules(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/portSchedules/{portScheduleId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdSwitchPortSchedulesPortScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.portSchedules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings', params] as const
}

export function useGetNetworksNetworkIdSwitchSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).switch.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).switch.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchSettingsKey() {
  return ['networks', '/networks/{networkId}/switch/settings', 'PUT'] as const
}

export function usePutNetworksNetworkIdSwitchSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsMtuKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/mtu', params] as const
}

export function useGetNetworksNetworkIdSwitchSettingsMtu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsMtuKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).switch.settings.mtu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettingsMtu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsMtuKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).switch.settings.mtu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchSettingsMtuKey() {
  return ['networks', '/networks/{networkId}/switch/settings/mtu', 'PUT'] as const
}

export function usePutNetworksNetworkIdSwitchSettingsMtu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchSettingsMtuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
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
              ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['settings']['mtu']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.mtu.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsMulticastKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/multicast', params] as const
}

export function useGetNetworksNetworkIdSwitchSettingsMulticast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsMulticastKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.multicast.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettingsMulticast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsMulticastKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.multicast.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchSettingsMulticastKey() {
  return ['networks', '/networks/{networkId}/switch/settings/multicast', 'PUT'] as const
}

export function usePutNetworksNetworkIdSwitchSettingsMulticast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchSettingsMulticastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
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
              ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.multicast.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsQosRulesKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules', params] as const
}

export function useGetNetworksNetworkIdSwitchSettingsQosRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsQosRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettingsQosRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsQosRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwitchSettingsQosRulesKey() {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules', 'POST'] as const
}

export function usePostNetworksNetworkIdSwitchSettingsQosRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwitchSettingsQosRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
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
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsQosRulesOrderKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules/order', params] as const
}

export function useGetNetworksNetworkIdSwitchSettingsQosRulesOrder<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsQosRulesOrderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettingsQosRulesOrder<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsQosRulesOrderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules.order.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchSettingsQosRulesOrderKey() {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules/order', 'PUT'] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchSettingsQosRulesOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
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
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules.order.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey(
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

export function useGetNetworksNetworkIdSwitchSettingsQosRulesQosRuleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettingsQosRulesQosRuleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey() {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}', 'PUT'] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['put']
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
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey() {
  return [
    'networks',
    '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['delete']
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
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.qosRules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchSettingsStormControlKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switch/settings/stormControl', params] as const
}

export function useGetNetworksNetworkIdSwitchSettingsStormControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsStormControlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.stormControl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchSettingsStormControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchSettingsStormControlKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.stormControl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSwitchSettingsStormControlKey() {
  return ['networks', '/networks/{networkId}/switch/settings/stormControl', 'PUT'] as const
}

export function usePutNetworksNetworkIdSwitchSettingsStormControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSwitchSettingsStormControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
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
              ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['settings']['stormControl']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switch.settings.stormControl.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchStacksKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/switchStacks', params] as const
}

export function useGetNetworksNetworkIdSwitchStacks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchStacksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).switchStacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchStacks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchStacksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).switchStacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwitchStacksKey() {
  return ['networks', '/networks/{networkId}/switchStacks', 'POST'] as const
}

export function usePostNetworksNetworkIdSwitchStacks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwitchStacksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switchStacks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSwitchStacksSwitchStackIdKey(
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

export function useGetNetworksNetworkIdSwitchStacksSwitchStackId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchStacksSwitchStackIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switchStacks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSwitchStacksSwitchStackId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSwitchStacksSwitchStackIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .switchStacks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdSwitchStacksSwitchStackIdKey() {
  return ['networks', '/networks/{networkId}/switchStacks/{switchStackId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdSwitchStacksSwitchStackId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdSwitchStacksSwitchStackIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switchStacks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwitchStacksSwitchStackIdAddKey() {
  return ['networks', '/networks/{networkId}/switchStacks/{switchStackId}/add', 'POST'] as const
}

export function usePostNetworksNetworkIdSwitchStacksSwitchStackIdAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwitchStacksSwitchStackIdAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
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
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['add']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switchStacks(params2)
          .add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetworksNetworkIdSwitchStacksSwitchStackIdRemoveKey() {
  return ['networks', '/networks/{networkId}/switchStacks/{switchStackId}/remove', 'POST'] as const
}

export function usePostNetworksNetworkIdSwitchStacksSwitchStackIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['switchStacks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdSwitchStacksSwitchStackIdRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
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
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['switchStacks']>['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .switchStacks(params2)
          .remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSyslogServersKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/syslogServers', params] as const
}

export function useGetNetworksNetworkIdSyslogServers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSyslogServersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).syslogServers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSyslogServers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSyslogServersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).syslogServers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSyslogServersKey() {
  return ['networks', '/networks/{networkId}/syslogServers', 'PUT'] as const
}

export function usePutNetworksNetworkIdSyslogServers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSyslogServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .syslogServers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdTrafficKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/traffic', params, keyArgs] as const
}

export function useGetNetworksNetworkIdTraffic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdTrafficKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).traffic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdTraffic<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdTrafficKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).traffic.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdUnbindKey() {
  return ['networks', '/networks/{networkId}/unbind', 'POST'] as const
}

export function usePostNetworksNetworkIdUnbind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdUnbindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['unbind']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['unbind']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).unbind.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdUplinkSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/uplinkSettings', params] as const
}

export function useGetNetworksNetworkIdUplinkSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdUplinkSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).uplinkSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdUplinkSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdUplinkSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).uplinkSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdUplinkSettingsKey() {
  return ['networks', '/networks/{networkId}/uplinkSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdUplinkSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdUplinkSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .uplinkSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdVlansKey(params: Parameters<typeof client.networks>[0]) {
  return ['networks', '/networks/{networkId}/vlans', params] as const
}

export function useGetNetworksNetworkIdVlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['vlans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdVlansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).vlans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdVlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['vlans']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdVlansKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).vlans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdVlansKey() {
  return ['networks', '/networks/{networkId}/vlans', 'POST'] as const
}

export function usePostNetworksNetworkIdVlans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdVlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['vlans']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.networks(params).vlans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdVlansVlanIdKey(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
) {
  return ['networks', '/networks/{networkId}/vlans/{vlanId}', params, params2] as const
}

export function useGetNetworksNetworkIdVlansVlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdVlansVlanIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).vlans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdVlansVlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdVlansVlanIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).vlans(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdVlansVlanIdKey() {
  return ['networks', '/networks/{networkId}/vlans/{vlanId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdVlansVlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdVlansVlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .vlans(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdVlansVlanIdKey() {
  return ['networks', '/networks/{networkId}/vlans/{vlanId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdVlansVlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['vlans']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdVlansVlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .vlans(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdVlansEnabledStateKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/vlansEnabledState', params] as const
}

export function useGetNetworksNetworkIdVlansEnabledState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdVlansEnabledStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).vlansEnabledState.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdVlansEnabledState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdVlansEnabledStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).vlansEnabledState.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdVlansEnabledStateKey() {
  return ['networks', '/networks/{networkId}/vlansEnabledState', 'PUT'] as const
}

export function usePutNetworksNetworkIdVlansEnabledState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdVlansEnabledStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .vlansEnabledState.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdWarmSpareSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/warmSpareSettings', params] as const
}

export function useGetNetworksNetworkIdWarmSpareSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWarmSpareSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).warmSpareSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdWarmSpareSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWarmSpareSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).warmSpareSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdWarmSpareSettingsKey() {
  return ['networks', '/networks/{networkId}/warmSpareSettings', 'PUT'] as const
}

export function usePutNetworksNetworkIdWarmSpareSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdWarmSpareSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .warmSpareSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdWirelessRfProfilesKey(
  params: Parameters<typeof client.networks>[0],
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/wireless/rfProfiles', params, keyArgs] as const
}

export function useGetNetworksNetworkIdWirelessRfProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWirelessRfProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).wireless.rfProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdWirelessRfProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWirelessRfProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).wireless.rfProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworksNetworkIdWirelessRfProfilesKey() {
  return ['networks', '/networks/{networkId}/wireless/rfProfiles', 'POST'] as const
}

export function usePostNetworksNetworkIdWirelessRfProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworksNetworkIdWirelessRfProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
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
              ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .wireless.rfProfiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdWirelessRfProfilesRfProfileIdKey(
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

export function useGetNetworksNetworkIdWirelessRfProfilesRfProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWirelessRfProfilesRfProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .wireless.rfProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdWirelessRfProfilesRfProfileId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWirelessRfProfilesRfProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .wireless.rfProfiles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdWirelessRfProfilesRfProfileIdKey() {
  return ['networks', '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}', 'PUT'] as const
}

export function usePutNetworksNetworkIdWirelessRfProfilesRfProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdWirelessRfProfilesRfProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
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
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .wireless.rfProfiles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteNetworksNetworkIdWirelessRfProfilesRfProfileIdKey() {
  return ['networks', '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}', 'DELETE'] as const
}

export function useDeleteNetworksNetworkIdWirelessRfProfilesRfProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  params2: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworksNetworkIdWirelessRfProfilesRfProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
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
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .wireless.rfProfiles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdWirelessSettingsKey(
  params: Parameters<typeof client.networks>[0],
) {
  return ['networks', '/networks/{networkId}/wireless/settings', params] as const
}

export function useGetNetworksNetworkIdWirelessSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWirelessSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).wireless.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdWirelessSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdWirelessSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.networks(params).wireless.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNetworksNetworkIdWirelessSettingsKey() {
  return ['networks', '/networks/{networkId}/wireless/settings', 'PUT'] as const
}

export function usePutNetworksNetworkIdWirelessSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdWirelessSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['wireless']['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .wireless.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutNetworksNetworkIdSmDevicesLockKey() {
  return ['networks', '/networks/{network_id}/sm/devices/lock', 'PUT'] as const
}

export function usePutNetworksNetworkIdSmDevicesLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNetworksNetworkIdSmDevicesLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[0]
        options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.networks>['sm']['devices']['lock']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['devices']['lock']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .networks(params)
          .sm.devices.lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmIdConnectivityKey(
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

export function useGetNetworksNetworkIdSmIdConnectivity<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdConnectivityKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .connectivity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmIdConnectivity<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdConnectivityKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .connectivity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmIdDesktopLogsKey(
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

export function useGetNetworksNetworkIdSmIdDesktopLogs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdDesktopLogsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .desktopLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmIdDesktopLogs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdDesktopLogsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .desktopLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmIdDeviceCommandLogsKey(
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

export function useGetNetworksNetworkIdSmIdDeviceCommandLogs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdDeviceCommandLogsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .deviceCommandLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmIdDeviceCommandLogs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdDeviceCommandLogsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .deviceCommandLogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNetworksNetworkIdSmIdPerformanceHistoryKey(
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

export function useGetNetworksNetworkIdSmIdPerformanceHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdPerformanceHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .performanceHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworksNetworkIdSmIdPerformanceHistory<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworksNetworkIdSmIdPerformanceHistoryKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .networks(params)
          .sm(params2)
          .performanceHistory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsKey() {
  return ['organizations', '/organizations'] as const
}

export function useGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOrganizationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}', params] as const
}

export function useGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdActionBatchesKey(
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

export function useGetOrganizationsOrganizationIdActionBatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdActionBatchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).actionBatches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdActionBatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdActionBatchesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).actionBatches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdActionBatchesKey() {
  return ['organizations', '/organizations/{organizationId}/actionBatches', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdActionBatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdActionBatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['actionBatches']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .actionBatches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdActionBatchesActionBatchIdKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/actionBatches/{actionBatchId}',
    'PUT',
  ] as const
}

export function usePutOrganizationsOrganizationIdActionBatchesActionBatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdActionBatchesActionBatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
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
              ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .actionBatches(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdActionBatchesActionBatchIdKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/actionBatches/{actionBatchId}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationsOrganizationIdActionBatchesActionBatchId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdActionBatchesActionBatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .actionBatches(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdAdminsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/admins', params] as const
}

export function useGetOrganizationsOrganizationIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['admins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdAdminsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).admins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['admins']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdAdminsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).admins.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdAdminsKey() {
  return ['organizations', '/organizations/{organizationId}/admins', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdAdmins<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdAdminsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['admins']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .admins.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdAdminsAdminIdKey() {
  return ['organizations', '/organizations/{organizationId}/admins/{adminId}', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdAdminsAdminId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['admins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdAdminsAdminIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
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
              ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .admins(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdAdminsAdminIdKey() {
  return ['organizations', '/organizations/{organizationId}/admins/{adminId}', 'DELETE'] as const
}

export function useDeleteOrganizationsOrganizationIdAdminsAdminId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['admins']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOrganizationsOrganizationIdAdminsAdminIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['admins']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .admins(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdApiRequestsKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/apiRequests', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdApiRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdApiRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).apiRequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdApiRequests<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdApiRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).apiRequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdApiRequestsOverviewKey(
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

export function useGetOrganizationsOrganizationIdApiRequestsOverview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdApiRequestsOverviewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .apiRequests.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdApiRequestsOverview<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdApiRequestsOverviewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .apiRequests.overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdClaimKey() {
  return ['organizations', '/organizations/{organizationId}/claim', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdClaim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['claim']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).claim.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdCloneKey() {
  return ['organizations', '/organizations/{organizationId}/clone', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdClone<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdConfigTemplatesKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/configTemplates', params] as const
}

export function useGetOrganizationsOrganizationIdConfigTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['configTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdConfigTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .configTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdConfigTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['configTemplates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdConfigTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .configTemplates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/configTemplates/{configTemplateId}',
    'DELETE',
  ] as const
}

export function useDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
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
              ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .configTemplates(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesKey(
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

export function useGetOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['configTemplates']
      >['switchProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .configTemplates(params2)
          .switchProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfiles<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.organizations>['configTemplates']
      >['switchProfiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .configTemplates(params2)
          .switchProfiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdConfigurationChangesKey(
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

export function useGetOrganizationsOrganizationIdConfigurationChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdConfigurationChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .configurationChanges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdConfigurationChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdConfigurationChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .configurationChanges.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdDeviceStatusesKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/deviceStatuses', params] as const
}

export function useGetOrganizationsOrganizationIdDeviceStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['deviceStatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdDeviceStatusesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).deviceStatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdDeviceStatuses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['deviceStatuses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdDeviceStatusesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).deviceStatuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdDevicesKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/devices', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInsightMonitoredMediaServersKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers',
    params,
  ] as const
}

export function useGetOrganizationsOrganizationIdInsightMonitoredMediaServers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInsightMonitoredMediaServersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInsightMonitoredMediaServers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInsightMonitoredMediaServersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdInsightMonitoredMediaServersKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdInsightMonitoredMediaServersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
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
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey(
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

export function useGetOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .insight.monitoredMediaServers(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdInventoryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/inventory', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdInventory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInventoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).inventory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdInventory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdInventoryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).inventory.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdLicenseStateKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/licenseState', params] as const
}

export function useGetOrganizationsOrganizationIdLicenseState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['licenseState']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdLicenseStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).licenseState.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdLicenseState<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['licenseState']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdLicenseStateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).licenseState.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdLicensesKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/licenses', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdLicensesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdLicensesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdLicensesAssignSeatsKey() {
  return ['organizations', '/organizations/{organizationId}/licenses/assignSeats', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdLicensesAssignSeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdLicensesAssignSeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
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
              ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['licenses']['assignSeats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .licenses.assignSeats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdLicensesMoveSeatsKey() {
  return ['organizations', '/organizations/{organizationId}/licenses/moveSeats', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdLicensesMoveSeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdLicensesMoveSeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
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
              ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['licenses']['moveSeats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .licenses.moveSeats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdLicensesRenewSeatsKey() {
  return ['organizations', '/organizations/{organizationId}/licenses/renewSeats', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdLicensesRenewSeats<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdLicensesRenewSeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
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
              ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['licenses']['renewSeats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .licenses.renewSeats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdLicensesLicenseIdKey(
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

export function useGetOrganizationsOrganizationIdLicensesLicenseId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdLicensesLicenseIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .licenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdLicensesLicenseId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdLicensesLicenseIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .licenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdNetworksKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organizationId}/networks', params, keyArgs] as const
}

export function useGetOrganizationsOrganizationIdNetworks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdNetworksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdNetworks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdNetworksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdNetworksKey() {
  return ['organizations', '/organizations/{organizationId}/networks', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdNetworks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdNetworksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['networks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .networks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdNetworksCombineKey() {
  return ['organizations', '/organizations/{organizationId}/networks/combine', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdNetworksCombine<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['networks']['combine']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['networks']['combine']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdNetworksCombineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['combine']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['networks']['combine']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['networks']['combine']['post']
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
              ReturnType<typeof client.organizations>['networks']['combine']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['networks']['combine']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .networks.combine.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdOpenapiSpecKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/openapiSpec', params] as const
}

export function useGetOrganizationsOrganizationIdOpenapiSpec<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['openapiSpec']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdOpenapiSpecKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).openapiSpec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdOpenapiSpec<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['openapiSpec']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdOpenapiSpecKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).openapiSpec.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdSamlRolesKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/samlRoles', params] as const
}

export function useGetOrganizationsOrganizationIdSamlRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSamlRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).samlRoles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdSamlRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSamlRolesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).samlRoles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsOrganizationIdSamlRolesKey() {
  return ['organizations', '/organizations/{organizationId}/samlRoles', 'POST'] as const
}

export function usePostOrganizationsOrganizationIdSamlRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsOrganizationIdSamlRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .samlRoles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdSamlRolesSamlRoleIdKey(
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

export function useGetOrganizationsOrganizationIdSamlRolesSamlRoleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSamlRolesSamlRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .samlRoles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdSamlRolesSamlRoleId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSamlRolesSamlRoleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .samlRoles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdSamlRolesSamlRoleIdKey() {
  return ['organizations', '/organizations/{organizationId}/samlRoles/{samlRoleId}', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdSamlRolesSamlRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdSamlRolesSamlRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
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
              ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .samlRoles(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdSecurityIntrusionSettingsKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return [
    'organizations',
    '/organizations/{organizationId}/security/intrusionSettings',
    params,
  ] as const
}

export function useGetOrganizationsOrganizationIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSecurityIntrusionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .security.intrusionSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSecurityIntrusionSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .security.intrusionSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdSecurityIntrusionSettingsKey() {
  return [
    'organizations',
    '/organizations/{organizationId}/security/intrusionSettings',
    'PUT',
  ] as const
}

export function usePutOrganizationsOrganizationIdSecurityIntrusionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdSecurityIntrusionSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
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
              ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['security']['intrusionSettings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .security.intrusionSettings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdSecurityEventsKey(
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

export function useGetOrganizationsOrganizationIdSecurityEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSecurityEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).securityEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdSecurityEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSecurityEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).securityEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdSnmpKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/snmp', params] as const
}

export function useGetOrganizationsOrganizationIdSnmp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['snmp']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSnmpKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).snmp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdSnmp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['snmp']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdSnmpKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).snmp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdThirdPartyVPNPeersKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/thirdPartyVPNPeers', params] as const
}

export function useGetOrganizationsOrganizationIdThirdPartyVPNPeers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdThirdPartyVPNPeersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .thirdPartyVPNPeers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdThirdPartyVPNPeers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdThirdPartyVPNPeersKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .thirdPartyVPNPeers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdThirdPartyVPNPeersKey() {
  return ['organizations', '/organizations/{organizationId}/thirdPartyVPNPeers', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdThirdPartyVPNPeers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdThirdPartyVPNPeersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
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
              ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .thirdPartyVPNPeers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdUplinksLossAndLatencyKey(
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

export function useGetOrganizationsOrganizationIdUplinksLossAndLatency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdUplinksLossAndLatencyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .uplinksLossAndLatency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdUplinksLossAndLatency<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdUplinksLossAndLatencyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .uplinksLossAndLatency.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdVpnFirewallRulesKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}/vpnFirewallRules', params] as const
}

export function useGetOrganizationsOrganizationIdVpnFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdVpnFirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .vpnFirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationIdVpnFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdVpnFirewallRulesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .organizations(params)
          .vpnFirewallRules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOrganizationsOrganizationIdVpnFirewallRulesKey() {
  return ['organizations', '/organizations/{organizationId}/vpnFirewallRules', 'PUT'] as const
}

export function usePutOrganizationsOrganizationIdVpnFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOrganizationsOrganizationIdVpnFirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[0]
        options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['vpnFirewallRules']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .organizations(params)
          .vpnFirewallRules.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
