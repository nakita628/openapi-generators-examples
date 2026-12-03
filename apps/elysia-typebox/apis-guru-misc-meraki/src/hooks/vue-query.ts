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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return ['devices', '/devices/{serial}/camera/analytics/live', toValue(params)] as const
}

export function getDevicesSerialCameraAnalyticsLiveQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCameraAnalyticsLiveQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.analytics.live.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['live']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCameraAnalyticsLiveQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialCameraAnalyticsLiveQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.analytics.live.get({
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

export function getDevicesSerialCameraAnalyticsOverviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'devices',
    '/devices/{serial}/camera/analytics/overview',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDevicesSerialCameraAnalyticsOverviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCameraAnalyticsOverviewQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.analytics.overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.devices>['camera']['analytics']['overview']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCameraAnalyticsOverviewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDevicesSerialCameraAnalyticsOverviewQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.analytics.overview.get({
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

export function getDevicesSerialCameraAnalyticsRecentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/camera/analytics/recent', toValue(params), keyArgs] as const
}

export function getDevicesSerialCameraAnalyticsRecentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCameraAnalyticsRecentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.analytics.recent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['recent']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCameraAnalyticsRecentQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDevicesSerialCameraAnalyticsRecentQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.analytics.recent.get({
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

export function getDevicesSerialCameraAnalyticsZonesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return ['devices', '/devices/{serial}/camera/analytics/zones', toValue(params)] as const
}

export function getDevicesSerialCameraAnalyticsZonesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCameraAnalyticsZonesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.analytics.zones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCameraAnalyticsZonesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialCameraAnalyticsZonesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.analytics.zones.get({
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

export function getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']>['history']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'devices',
    '/devices/{serial}/camera/analytics/zones/{zoneId}/history',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.devices>['camera']['analytics']['zones']>['history']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.analytics.zones(toValue(params2))
        .history.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.devices>['camera']['analytics']['zones']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDevicesSerialCameraAnalyticsZonesZoneIdHistoryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.analytics.zones(toValue(params2))
          .history.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDevicesSerialCameraQualityAndRetentionSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return [
    'devices',
    '/devices/{serial}/camera/qualityAndRetentionSettings',
    toValue(params),
  ] as const
}

export function getDevicesSerialCameraQualityAndRetentionSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCameraQualityAndRetentionSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.qualityAndRetentionSettings.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.devices>['camera']['qualityAndRetentionSettings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCameraQualityAndRetentionSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialCameraQualityAndRetentionSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.qualityAndRetentionSettings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
        .devices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return ['devices', '/devices/{serial}/camera/video/settings', toValue(params)] as const
}

export function getDevicesSerialCameraVideoSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCameraVideoSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .camera.video.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['camera']['video']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCameraVideoSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialCameraVideoSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .camera.video.settings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client
        .devices(toValue(params))
        .camera.video.settings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return ['devices', '/devices/{serial}/cellularGateway/settings', toValue(params)] as const
}

export function getDevicesSerialCellularGatewaySettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialCellularGatewaySettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .cellularGateway.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['cellularGateway']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialCellularGatewaySettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialCellularGatewaySettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .cellularGateway.settings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
        .devices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
) {
  return [
    'devices',
    '/devices/{serial}/cellularGateway/settings/portForwardingRules',
    toValue(params),
  ] as const
}

export function getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['cellularGateway']['settings']['portForwardingRules']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .cellularGateway.settings.portForwardingRules.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDevicesSerialCellularGatewaySettingsPortForwardingRulesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .cellularGateway.settings.portForwardingRules.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
        .devices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/clients', toValue(params), keyArgs] as const
}

export function getDevicesSerialClientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['clients']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialClientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['clients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialClientsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialClientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .clients.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
      const { data, error } = await client
        .devices(toValue(params))
        .switch.ports.cycle.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.devices>['switch']['ports']['cycle']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{serial}/switchPortStatuses', toValue(params), keyArgs] as const
}

export function getDevicesSerialSwitchPortStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.devices>['switchPortStatuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialSwitchPortStatusesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .switchPortStatuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialSwitchPortStatusesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDevicesSerialSwitchPortStatusesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .switchPortStatuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDevicesSerialSwitchPortStatusesPacketsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'devices',
    '/devices/{serial}/switchPortStatuses/packets',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDevicesSerialSwitchPortStatusesPacketsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: Parameters<
    ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDevicesSerialSwitchPortStatusesPacketsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .devices(toValue(params))
        .switchPortStatuses.packets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.devices>['switchPortStatuses']['packets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDevicesSerialSwitchPortStatusesPacketsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDevicesSerialSwitchPortStatusesPacketsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .devices(toValue(params))
          .switchPortStatuses.packets.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>) {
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
        .devices(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.devices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNetworksNetworkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}', toValue(params)] as const
}

export function getNetworksNetworkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNetworksNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutNetworksNetworkIdMutationKey() {
  return ['networks', '/networks/{networkId}', 'PUT'] as const
}

export function getPutNetworksNetworkIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNetworksNetworkId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.networks>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/accessPolicies', toValue(params)] as const
}

export function getNetworksNetworkIdAccessPoliciesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['accessPolicies']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdAccessPoliciesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .accessPolicies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['accessPolicies']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdAccessPoliciesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdAccessPoliciesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .accessPolicies.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdAirMarshalQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/airMarshal', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdAirMarshalQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['airMarshal']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdAirMarshalQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .airMarshal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['airMarshal']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdAirMarshalQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdAirMarshalQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .airMarshal.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdAlertSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/alertSettings', toValue(params)] as const
}

export function getNetworksNetworkIdAlertSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['alertSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdAlertSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .alertSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['alertSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdAlertSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdAlertSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .alertSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .alertSettings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/appliance/firewall/inboundFirewallRules',
    toValue(params),
  ] as const
}

export function getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['appliance']['firewall']['inboundFirewallRules']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .appliance.firewall.inboundFirewallRules.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdApplianceFirewallInboundFirewallRulesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .appliance.firewall.inboundFirewallRules.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/appliancePorts', toValue(params)] as const
}

export function getNetworksNetworkIdAppliancePortsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['appliancePorts']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdAppliancePortsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .appliancePorts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['appliancePorts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdAppliancePortsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdAppliancePortsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .appliancePorts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/appliancePorts/{appliancePortId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdAppliancePortsAppliancePortIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .appliancePorts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['appliancePorts']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdAppliancePortsAppliancePortIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .appliancePorts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0]>,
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
        .networks(toValue(params))
        .appliancePorts(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['appliancePorts']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).bind.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/bluetoothClients', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdBluetoothClientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothClients']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdBluetoothClientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .bluetoothClients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdBluetoothClientsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdBluetoothClientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .bluetoothClients.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/bluetoothClients/{bluetoothClientId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .bluetoothClients(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['bluetoothClients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['bluetoothClients']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdBluetoothClientsBluetoothClientIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .bluetoothClients(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdBluetoothSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/bluetoothSettings', toValue(params)] as const
}

export function getNetworksNetworkIdBluetoothSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['bluetoothSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdBluetoothSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .bluetoothSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['bluetoothSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdBluetoothSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdBluetoothSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .bluetoothSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .bluetoothSettings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles',
    toValue(params),
  ] as const
}

export function getNetworksNetworkIdCameraQualityRetentionProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .camera.qualityRetentionProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdCameraQualityRetentionProfilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .camera.qualityRetentionProfiles.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
) {
  return [
    'networks',
    '/networks/{networkId}/camera/qualityRetentionProfiles/{qualityRetentionProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .camera.qualityRetentionProfiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdCameraQualityRetentionProfilesQualityRetentionProfileIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .camera.qualityRetentionProfiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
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
        .networks(toValue(params))
        .camera.qualityRetentionProfiles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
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
        .networks(toValue(params))
        .camera.qualityRetentionProfiles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['camera']['qualityRetentionProfiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/camera/schedules', toValue(params)] as const
}

export function getNetworksNetworkIdCameraSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['camera']['schedules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdCameraSchedulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .camera.schedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['camera']['schedules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdCameraSchedulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdCameraSchedulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .camera.schedules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['cameras']>[0]>,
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
        .networks(toValue(params))
        .cameras(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['cameras']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['cameras']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/cameras/{serial}/videoLink',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdCamerasSerialVideoLinkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['cameras']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdCamerasSerialVideoLinkQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .cameras(toValue(params2))
        .videoLink.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['cameras']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['cameras']>['videoLink']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdCamerasSerialVideoLinkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdCamerasSerialVideoLinkQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .cameras(toValue(params2))
          .videoLink.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdCellularFirewallRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/cellularFirewallRules', toValue(params)] as const
}

export function getNetworksNetworkIdCellularFirewallRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdCellularFirewallRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .cellularFirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['cellularFirewallRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdCellularFirewallRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdCellularFirewallRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .cellularFirewallRules.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .cellularFirewallRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/clients', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdClientsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['clients']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdClientsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['clients']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdClientsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsConnectionStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/connectionStats',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsConnectionStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdClientsConnectionStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients.connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['clients']['connectionStats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsConnectionStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsConnectionStatsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients.connectionStats.get({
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

export function getNetworksNetworkIdClientsLatencyStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/latencyStats',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsLatencyStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdClientsLatencyStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients.latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['clients']['latencyStats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsLatencyStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsLatencyStatsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients.latencyStats.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .clients.provision.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdClientsClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdClientsClientIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdClientsClientIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/connectionStats',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdConnectionStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['clients']>['connectionStats']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsClientIdConnectionStatsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .connectionStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/events',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdClientsClientIdEventsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsClientIdEventsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/latencyHistory',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdLatencyHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .latencyHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['clients']>['latencyHistory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsClientIdLatencyHistoryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .latencyHistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/latencyStats',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdClientsClientIdLatencyStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['clients']>['latencyStats']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsClientIdLatencyStatsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .latencyStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdClientsClientIdPolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/policy',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdClientsClientIdPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdClientsClientIdPolicyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['clients']>['policy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdPolicyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdClientsClientIdPolicyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .policy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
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
        .networks(toValue(params))
        .clients(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/splashAuthorizationStatus',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['splashAuthorizationStatus']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .splashAuthorizationStatus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsClientIdSplashAuthorizationStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .splashAuthorizationStatus.get({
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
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
        .networks(toValue(params))
        .clients(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/clients/{clientId}/usageHistory',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdClientsClientIdUsageHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .clients(toValue(params2))
        .usageHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['clients']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['clients']>['usageHistory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdClientsClientIdUsageHistoryQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .clients(toValue(params2))
          .usageHistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdConnectionStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/connectionStats', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdConnectionStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['connectionStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdConnectionStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['connectionStats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdConnectionStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdConnectionStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .connectionStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdContentFilteringQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/contentFiltering', toValue(params)] as const
}

export function getNetworksNetworkIdContentFilteringQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['contentFiltering']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdContentFilteringQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .contentFiltering.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['contentFiltering']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdContentFilteringQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdContentFilteringQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .contentFiltering.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .contentFiltering.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/contentFiltering/categories', toValue(params)] as const
}

export function getNetworksNetworkIdContentFilteringCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdContentFilteringCategoriesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .contentFiltering.categories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['contentFiltering']['categories']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdContentFilteringCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdContentFilteringCategoriesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .contentFiltering.categories.get({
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

export function getNetworksNetworkIdDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/devices', toValue(params)] as const
}

export function getNetworksNetworkIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdDevicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdDevicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .devices.claim.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/connectionStats',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesConnectionStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdDevicesConnectionStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices.connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['devices']['connectionStats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesConnectionStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesConnectionStatsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices.connectionStats.get({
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

export function getNetworksNetworkIdDevicesLatencyStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/latencyStats',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesLatencyStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdDevicesLatencyStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices.latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['devices']['latencyStats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesLatencyStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesLatencyStatsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices.latencyStats.get({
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

export function getNetworksNetworkIdDevicesSerialQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdDevicesSerialQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdDevicesSerialQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesSerialQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdDevicesSerialQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.networks>['devices']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['devices']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/connectionStats',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialConnectionStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .connectionStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['devices']>['connectionStats']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesSerialConnectionStatsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .connectionStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/latencyStats',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialLatencyStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['devices']>['latencyStats']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesSerialLatencyStatsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .latencyStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/lossAndLatencyHistory',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['lossAndLatencyHistory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .lossAndLatencyHistory.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesSerialLossAndLatencyHistoryQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .lossAndLatencyHistory.get({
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

export function getNetworksNetworkIdDevicesSerialPerformanceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/performance',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdDevicesSerialPerformanceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdDevicesSerialPerformanceQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .performance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['devices']>['performance']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesSerialPerformanceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesSerialPerformanceQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .performance.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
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
        .networks(toValue(params))
        .devices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['devices']>['reboot']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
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
        .networks(toValue(params))
        .devices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['devices']>['remove']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/uplink',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdDevicesSerialUplinkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdDevicesSerialUplinkQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .uplink.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['devices']>['uplink']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesSerialUplinkQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdDevicesSerialUplinkQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .uplink.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/devices/{serial}/wireless/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdDevicesSerialWirelessStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['devices']>['wireless']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .devices(toValue(params2))
        .wireless.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.networks>['devices']
                >['wireless']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.networks>['devices']
                >['wireless']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdDevicesSerialWirelessStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .devices(toValue(params2))
          .wireless.status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/events', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdEventsEventTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/events/eventTypes', toValue(params)] as const
}

export function getNetworksNetworkIdEventsEventTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['events']['eventTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdEventsEventTypesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .events.eventTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['events']['eventTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdEventsEventTypesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdEventsEventTypesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .events.eventTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdFailedConnectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/failedConnections', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdFailedConnectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['failedConnections']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdFailedConnectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .failedConnections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['failedConnections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdFailedConnectionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdFailedConnectionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .failedConnections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdFirewalledServicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/firewalledServices', toValue(params)] as const
}

export function getNetworksNetworkIdFirewalledServicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['firewalledServices']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdFirewalledServicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .firewalledServices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['firewalledServices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdFirewalledServicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdFirewalledServicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .firewalledServices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdFirewalledServicesServiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0]
  >,
) {
  return [
    'networks',
    '/networks/{networkId}/firewalledServices/{service}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdFirewalledServicesServiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdFirewalledServicesServiceQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .firewalledServices(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdFirewalledServicesServiceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdFirewalledServicesServiceQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .firewalledServices(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0]
  >,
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
        .networks(toValue(params))
        .firewalledServices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['firewalledServices']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['firewalledServices']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/floorPlans', toValue(params)] as const
}

export function getNetworksNetworkIdFloorPlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['floorPlans']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdFloorPlansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .floorPlans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['floorPlans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdFloorPlansQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdFloorPlansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .floorPlans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).floorPlans.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/floorPlans/{floorPlanId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdFloorPlansFloorPlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .floorPlans(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdFloorPlansFloorPlanIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .floorPlans(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .floorPlans(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['floorPlans']>['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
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
        .networks(toValue(params))
        .floorPlans(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['floorPlans']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/l3FirewallRules', toValue(params)] as const
}

export function getNetworksNetworkIdL3FirewallRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['l3FirewallRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdL3FirewallRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .l3FirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['l3FirewallRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdL3FirewallRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdL3FirewallRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .l3FirewallRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .l3FirewallRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/l7FirewallRules', toValue(params)] as const
}

export function getNetworksNetworkIdL7FirewallRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['l7FirewallRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdL7FirewallRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .l7FirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['l7FirewallRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdL7FirewallRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdL7FirewallRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .l7FirewallRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .l7FirewallRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/l7FirewallRules/applicationCategories',
    toValue(params),
  ] as const
}

export function getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['l7FirewallRules']['applicationCategories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .l7FirewallRules.applicationCategories.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.networks
                >['l7FirewallRules']['applicationCategories']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.networks
                >['l7FirewallRules']['applicationCategories']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdL7FirewallRulesApplicationCategoriesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .l7FirewallRules.applicationCategories.get({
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

export function getNetworksNetworkIdLatencyStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/latencyStats', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdLatencyStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['latencyStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdLatencyStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .latencyStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['latencyStats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdLatencyStatsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdLatencyStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .latencyStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdMerakiAuthUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/merakiAuthUsers', toValue(params)] as const
}

export function getNetworksNetworkIdMerakiAuthUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdMerakiAuthUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .merakiAuthUsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdMerakiAuthUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .merakiAuthUsers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/merakiAuthUsers/{merakiAuthUserId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .merakiAuthUsers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['merakiAuthUsers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['merakiAuthUsers']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdMerakiAuthUsersMerakiAuthUserIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .merakiAuthUsers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdOneToManyNatRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/oneToManyNatRules', toValue(params)] as const
}

export function getNetworksNetworkIdOneToManyNatRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdOneToManyNatRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .oneToManyNatRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['oneToManyNatRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdOneToManyNatRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdOneToManyNatRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .oneToManyNatRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .oneToManyNatRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/oneToOneNatRules', toValue(params)] as const
}

export function getNetworksNetworkIdOneToOneNatRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdOneToOneNatRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .oneToOneNatRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['oneToOneNatRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdOneToOneNatRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdOneToOneNatRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .oneToOneNatRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .oneToOneNatRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/piiKeys', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdPiiPiiKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdPiiPiiKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .pii.piiKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['piiKeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdPiiPiiKeysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdPiiPiiKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .pii.piiKeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdPiiRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/pii/requests', toValue(params)] as const
}

export function getNetworksNetworkIdPiiRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdPiiRequestsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .pii.requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdPiiRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdPiiRequestsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .pii.requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .pii.requests.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/pii/requests/{requestId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdPiiRequestsRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdPiiRequestsRequestIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .pii.requests(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdPiiRequestsRequestIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdPiiRequestsRequestIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .pii.requests(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0]>,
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
        .networks(toValue(params))
        .pii.requests(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['pii']['requests']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['pii']['requests']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/pii/smDevicesForKey',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdPiiSmDevicesForKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdPiiSmDevicesForKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .pii.smDevicesForKey.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['pii']['smDevicesForKey']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdPiiSmDevicesForKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdPiiSmDevicesForKeyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .pii.smDevicesForKey.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdPiiSmOwnersForKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/pii/smOwnersForKey', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdPiiSmOwnersForKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdPiiSmOwnersForKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .pii.smOwnersForKey.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['pii']['smOwnersForKey']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdPiiSmOwnersForKeyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdPiiSmOwnersForKeyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .pii.smOwnersForKey.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdPortForwardingRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/portForwardingRules', toValue(params)] as const
}

export function getNetworksNetworkIdPortForwardingRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdPortForwardingRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .portForwardingRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdPortForwardingRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdPortForwardingRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .portForwardingRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .portForwardingRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['portForwardingRules']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.networks>['portForwardingRules']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['portForwardingRules']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/security/intrusionSettings', toValue(params)] as const
}

export function getNetworksNetworkIdSecurityIntrusionSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['security']['intrusionSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSecurityIntrusionSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .security.intrusionSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['security']['intrusionSettings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSecurityIntrusionSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSecurityIntrusionSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .security.intrusionSettings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/security/malwareSettings', toValue(params)] as const
}

export function getNetworksNetworkIdSecurityMalwareSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSecurityMalwareSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .security.malwareSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['security']['malwareSettings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSecurityMalwareSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSecurityMalwareSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .security.malwareSettings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/securityEvents', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdSecurityEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['securityEvents']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSecurityEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .securityEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['securityEvents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSecurityEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSecurityEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .securityEvents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSiteToSiteVpnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/siteToSiteVpn', toValue(params)] as const
}

export function getNetworksNetworkIdSiteToSiteVpnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSiteToSiteVpnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .siteToSiteVpn.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['siteToSiteVpn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSiteToSiteVpnQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSiteToSiteVpnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .siteToSiteVpn.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .siteToSiteVpn.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0]
  >,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/bypassActivationLockAttempts/{attemptId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.bypassActivationLockAttempts(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['bypassActivationLockAttempts']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmBypassActivationLockAttemptsAttemptIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.bypassActivationLockAttempts(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .sm.device.fields.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['sm']['device']['fields']['put']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .sm.device.wipe.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.networks>['sm']['device']['wipe']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['device']['wipe']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['device']>[0]>,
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
        .networks(toValue(params))
        .sm.device(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['device']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.networks>['sm']['device']
              >['refreshDetails']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['sm']['device']
              >['refreshDetails']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/devices', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdSmDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmDevicesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .sm.devices.checkin.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['devices']['checkin']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .sm.devices.tags.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['devices']>[0]>,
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
        .networks(toValue(params))
        .sm.devices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/sm/profiles', toValue(params)] as const
}

export function getNetworksNetworkIdSmProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['profiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmProfilesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmProfilesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmTargetGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/targetGroups', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdSmTargetGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmTargetGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.targetGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmTargetGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmTargetGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.targetGroups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .sm.targetGroups.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['sm']['targetGroups']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/sm/targetGroups/{targetGroupId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.targetGroups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmTargetGroupsTargetGroupIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.targetGroups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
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
        .networks(toValue(params))
        .sm.targetGroups(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']['targetGroups']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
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
        .networks(toValue(params))
        .sm.targetGroups(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['sm']['targetGroups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['user']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/user/{userId}/deviceProfiles',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['user']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['user']>['deviceProfiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.user(toValue(params2))
        .deviceProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['user']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.networks>['sm']['user']
                >['deviceProfiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.networks>['sm']['user']
                >['deviceProfiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmUserUserIdDeviceProfilesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.user(toValue(params2))
          .deviceProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['user']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/user/{userId}/softwares',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmUserUserIdSoftwaresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['user']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.user(toValue(params2))
        .softwares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']['user']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']['user']>['softwares']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmUserUserIdSoftwaresQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.user(toValue(params2))
          .softwares.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/sm/users', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdSmUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['sm']['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm.users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['sm']['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm.users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/cellularUsageHistory',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .cellularUsageHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['cellularUsageHistory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmDeviceIdCellularUsageHistoryQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .cellularUsageHistory.get({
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

export function getNetworksNetworkIdSmDeviceIdCertsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/certs',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdCertsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmDeviceIdCertsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .certs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['certs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdCertsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmDeviceIdCertsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .certs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/deviceProfiles',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .deviceProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['deviceProfiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmDeviceIdDeviceProfilesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .deviceProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/networkAdapters',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .networkAdapters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['networkAdapters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmDeviceIdNetworkAdaptersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .networkAdapters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/restrictions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdRestrictionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .restrictions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['restrictions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmDeviceIdRestrictionsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .restrictions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/securityCenters',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdSecurityCentersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .securityCenters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['securityCenters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmDeviceIdSecurityCentersQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .securityCenters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/softwares',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdSoftwaresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .softwares.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['softwares']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmDeviceIdSoftwaresQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .softwares.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmDeviceIdWlanListsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/sm/{deviceId}/wlanLists',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSmDeviceIdWlanListsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmDeviceIdWlanListsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .wlanLists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['wlanLists']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmDeviceIdWlanListsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSmDeviceIdWlanListsQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .wlanLists.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSnmpSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/snmpSettings', toValue(params)] as const
}

export function getNetworksNetworkIdSnmpSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['snmpSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSnmpSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .snmpSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['snmpSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSnmpSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSnmpSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .snmpSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSplashLoginAttemptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/splashLoginAttempts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSplashLoginAttemptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSplashLoginAttemptsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .splashLoginAttempts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['splashLoginAttempts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSplashLoginAttemptsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSplashLoginAttemptsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .splashLoginAttempts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).split.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNetworksNetworkIdSsidsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/ssids', toValue(params)] as const
}

export function getNetworksNetworkIdSsidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['ssids']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSsidsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .ssids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['ssids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSsidsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSsidsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .ssids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSsidsNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/ssids/{number}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSsidsNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSsidsNumberQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .ssids(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['ssids']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSsidsNumberQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSsidsNumberQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .ssids(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .ssids(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/ssids/{number}/l3FirewallRules',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .ssids(toValue(params2))
        .l3FirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['ssids']>['l3FirewallRules']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSsidsNumberL3FirewallRulesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .ssids(toValue(params2))
          .l3FirewallRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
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
        .networks(toValue(params))
        .ssids(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/ssids/{number}/splashSettings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSsidsNumberSplashSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .ssids(toValue(params2))
        .splashSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['ssids']>['splashSettings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSsidsNumberSplashSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .ssids(toValue(params2))
          .splashSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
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
        .networks(toValue(params))
        .ssids(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['ssids']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/staticRoutes', toValue(params)] as const
}

export function getNetworksNetworkIdStaticRoutesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['staticRoutes']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdStaticRoutesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .staticRoutes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['staticRoutes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdStaticRoutesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdStaticRoutesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .staticRoutes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .staticRoutes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/staticRoutes/{staticRouteId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdStaticRoutesStaticRouteIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .staticRoutes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdStaticRoutesStaticRouteIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .staticRoutes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .staticRoutes(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['staticRoutes']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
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
        .networks(toValue(params))
        .staticRoutes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['staticRoutes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .swapWarmSpare.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switch/linkAggregations', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchLinkAggregationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchLinkAggregationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.linkAggregations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['linkAggregations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchLinkAggregationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchLinkAggregationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.linkAggregations.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0]
  >,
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
        .networks(toValue(params))
        .switch.linkAggregations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0]
  >,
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
        .networks(toValue(params))
        .switch.linkAggregations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['linkAggregations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.networks>['switch']['linkAggregations']
                >['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switch/portSchedules', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchPortSchedulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchPortSchedulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.portSchedules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchPortSchedulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchPortSchedulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.portSchedules.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .switch.portSchedules.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['portSchedules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.networks>['switch']['portSchedules']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['switch']['portSchedules']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0]
  >,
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
        .networks(toValue(params))
        .switch.portSchedules(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0]
  >,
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
        .networks(toValue(params))
        .switch.portSchedules(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['portSchedules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switch/settings', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['switch']['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switch/settings/mtu', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchSettingsMtuQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchSettingsMtuQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.mtu.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['switch']['settings']['mtu']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsMtuQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchSettingsMtuQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.mtu.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.mtu.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switch/settings/multicast', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchSettingsMulticastQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchSettingsMulticastQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.multicast.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['multicast']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsMulticastQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchSettingsMulticastQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.multicast.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['multicast']['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switch/settings/qosRules', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchSettingsQosRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchSettingsQosRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.qosRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchSettingsQosRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.qosRules.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/switch/settings/qosRules/order',
    toValue(params),
  ] as const
}

export function getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.qosRules.order.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']['order']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchSettingsQosRulesOrderQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.qosRules.order.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
) {
  return [
    'networks',
    '/networks/{networkId}/switch/settings/qosRules/{qosRuleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.qosRules(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSwitchSettingsQosRulesQosRuleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.qosRules(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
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
        .networks(toValue(params))
        .switch.settings.qosRules(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['qosRules']
              >['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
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
        .networks(toValue(params))
        .switch.settings.qosRules(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['switch']['settings']['qosRules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/switch/settings/stormControl',
    toValue(params),
  ] as const
}

export function getNetworksNetworkIdSwitchSettingsStormControlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<
    ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchSettingsStormControlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switch.settings.stormControl.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.networks>['switch']['settings']['stormControl']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchSettingsStormControlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchSettingsStormControlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switch.settings.stormControl.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
        .networks(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/switchStacks', toValue(params)] as const
}

export function getNetworksNetworkIdSwitchStacksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['switchStacks']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSwitchStacksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switchStacks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['switchStacks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchStacksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSwitchStacksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switchStacks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .switchStacks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/switchStacks/{switchStackId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdSwitchStacksSwitchStackIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .switchStacks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['switchStacks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSwitchStacksSwitchStackIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .switchStacks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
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
        .networks(toValue(params))
        .switchStacks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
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
        .networks(toValue(params))
        .switchStacks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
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
        .networks(toValue(params))
        .switchStacks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['switchStacks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/syslogServers', toValue(params)] as const
}

export function getNetworksNetworkIdSyslogServersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['syslogServers']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSyslogServersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .syslogServers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['syslogServers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSyslogServersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdSyslogServersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .syslogServers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .syslogServers.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['networks', '/networks/{networkId}/traffic', toValue(params), keyArgs] as const
}

export function getNetworksNetworkIdTrafficQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['traffic']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdTrafficQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .traffic.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['traffic']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdTrafficQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdTrafficQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .traffic.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).unbind.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/uplinkSettings', toValue(params)] as const
}

export function getNetworksNetworkIdUplinkSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['uplinkSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdUplinkSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .uplinkSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['uplinkSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdUplinkSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdUplinkSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .uplinkSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .uplinkSettings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getNetworksNetworkIdVlansQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/vlans', toValue(params)] as const
}

export function getNetworksNetworkIdVlansQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['vlans']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdVlansQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .vlans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['vlans']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdVlansQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdVlansQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .vlans.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client.networks(toValue(params)).vlans.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
) {
  return [
    'networks',
    '/networks/{networkId}/vlans/{vlanId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdVlansVlanIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdVlansVlanIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .vlans(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdVlansVlanIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdVlansVlanIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .vlans(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .vlans(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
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
      const { data, error } = await client
        .networks(toValue(params))
        .vlans(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['vlans']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.networks>['vlans']>['delete']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/vlansEnabledState', toValue(params)] as const
}

export function getNetworksNetworkIdVlansEnabledStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['vlansEnabledState']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdVlansEnabledStateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .vlansEnabledState.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['vlansEnabledState']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdVlansEnabledStateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdVlansEnabledStateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .vlansEnabledState.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .vlansEnabledState.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/warmSpareSettings', toValue(params)] as const
}

export function getNetworksNetworkIdWarmSpareSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['warmSpareSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdWarmSpareSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .warmSpareSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['warmSpareSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdWarmSpareSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdWarmSpareSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .warmSpareSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .warmSpareSettings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{networkId}/wireless/rfProfiles',
    toValue(params),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdWirelessRfProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdWirelessRfProfilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .wireless.rfProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdWirelessRfProfilesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .wireless.rfProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .wireless.rfProfiles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['wireless']['rfProfiles']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
) {
  return [
    'networks',
    '/networks/{networkId}/wireless/rfProfiles/{rfProfileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .wireless.rfProfiles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['wireless']['rfProfiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdWirelessRfProfilesRfProfileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .wireless.rfProfiles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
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
        .networks(toValue(params))
        .wireless.rfProfiles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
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
        .networks(toValue(params))
        .wireless.rfProfiles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.networks>['wireless']['rfProfiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
) {
  return ['networks', '/networks/{networkId}/wireless/settings', toValue(params)] as const
}

export function getNetworksNetworkIdWirelessSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdWirelessSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .wireless.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdWirelessSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getNetworksNetworkIdWirelessSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .wireless.settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .wireless.settings.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.networks>['wireless']['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.networks>['wireless']['settings']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.networks>['wireless']['settings']['put']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>) {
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
      const { data, error } = await client
        .networks(toValue(params))
        .sm.devices.lock.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/connectivity',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdConnectivityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmIdConnectivityQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .connectivity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['connectivity']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmIdConnectivityQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmIdConnectivityQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .connectivity.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmIdDesktopLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/desktopLogs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdDesktopLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getNetworksNetworkIdSmIdDesktopLogsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .desktopLogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.networks>['sm']>['desktopLogs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmIdDesktopLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmIdDesktopLogsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .desktopLogs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/deviceCommandLogs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdDeviceCommandLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .deviceCommandLogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['deviceCommandLogs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmIdDeviceCommandLogsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .deviceCommandLogs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNetworksNetworkIdSmIdPerformanceHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'networks',
    '/networks/{network_id}/sm/{id}/performanceHistory',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getNetworksNetworkIdSmIdPerformanceHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getNetworksNetworkIdSmIdPerformanceHistoryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .networks(toValue(params))
        .sm(toValue(params2))
        .performanceHistory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.networks>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.networks>['sm']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.networks>['sm']>['performanceHistory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getNetworksNetworkIdSmIdPerformanceHistoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getNetworksNetworkIdSmIdPerformanceHistoryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .networks(toValue(params))
          .sm(toValue(params2))
          .performanceHistory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsQueryKey() {
  return ['organizations', '/organizations'] as const
}

export function getOrganizationsQueryOptions(
  options?: Parameters<typeof client.organizations.get>[0],
) {
  return {
    queryKey: getOrganizationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
          ReturnType<typeof getOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrganizationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.organizations.get({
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

export function getOrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}', toValue(params)] as const
}

export function getOrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdActionBatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/actionBatches',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdActionBatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['actionBatches']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdActionBatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .actionBatches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdActionBatchesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdActionBatchesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .actionBatches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client
        .organizations(toValue(params))
        .actionBatches.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['actionBatches']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['actionBatches']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['actionBatches']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0]
  >,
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
        .organizations(toValue(params))
        .actionBatches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['actionBatches']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0]
  >,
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
        .organizations(toValue(params))
        .actionBatches(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['actionBatches']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/admins', toValue(params)] as const
}

export function getOrganizationsOrganizationIdAdminsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['admins']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdAdminsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .admins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['admins']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdAdminsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdAdminsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .admins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).admins.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['admins']>[0]>,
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
      const { data, error } = await client
        .organizations(toValue(params))
        .admins(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['admins']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['admins']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['admins']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['admins']>[0]>,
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
        .organizations(toValue(params))
        .admins(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['admins']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/apiRequests',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdApiRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['apiRequests']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdApiRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .apiRequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['apiRequests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdApiRequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdApiRequestsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .apiRequests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdApiRequestsOverviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/apiRequests/overview',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdApiRequestsOverviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organizations>['apiRequests']['overview']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdApiRequestsOverviewQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .apiRequests.overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['apiRequests']['overview']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdApiRequestsOverviewQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdApiRequestsOverviewQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .apiRequests.overview.get({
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

export function getPostOrganizationsOrganizationIdClaimMutationKey() {
  return ['organizations', '/organizations/{organizationId}/claim', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdClaimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['claim']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).claim.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client.organizations(toValue(params)).clone.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/configTemplates',
    toValue(params),
  ] as const
}

export function getOrganizationsOrganizationIdConfigTemplatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['configTemplates']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdConfigTemplatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .configTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['configTemplates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdConfigTemplatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdConfigTemplatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .configTemplates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0]
  >,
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
        .organizations(toValue(params))
        .configTemplates(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0]
  >,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/configTemplates/{configTemplateId}/switchProfiles',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['configTemplates']>['switchProfiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .configTemplates(toValue(params2))
        .switchProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['configTemplates']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdConfigTemplatesConfigTemplateIdSwitchProfilesQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .configTemplates(toValue(params2))
          .switchProfiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdConfigurationChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/configurationChanges',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdConfigurationChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['configurationChanges']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdConfigurationChangesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .configurationChanges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['configurationChanges']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdConfigurationChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdConfigurationChangesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .configurationChanges.get({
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

export function getOrganizationsOrganizationIdDeviceStatusesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/deviceStatuses',
    toValue(params),
  ] as const
}

export function getOrganizationsOrganizationIdDeviceStatusesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['deviceStatuses']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdDeviceStatusesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .deviceStatuses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['deviceStatuses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdDeviceStatusesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdDeviceStatusesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .deviceStatuses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/devices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdDevicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers',
    toValue(params),
  ] as const
}

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .insight.monitoredMediaServers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdInsightMonitoredMediaServersQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .insight.monitoredMediaServers.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/insight/monitoredMediaServers/{monitoredMediaServerId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .insight.monitoredMediaServers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdInsightMonitoredMediaServersMonitoredMediaServerIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .insight.monitoredMediaServers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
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
        .organizations(toValue(params))
        .insight.monitoredMediaServers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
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
        .organizations(toValue(params))
        .insight.monitoredMediaServers(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['insight']['monitoredMediaServers']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/inventory',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdInventoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['inventory']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdInventoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .inventory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['inventory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdInventoryQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdInventoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .inventory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdLicenseStateQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/licenseState', toValue(params)] as const
}

export function getOrganizationsOrganizationIdLicenseStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['licenseState']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdLicenseStateQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .licenseState.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['licenseState']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdLicenseStateQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdLicenseStateQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .licenseState.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdLicensesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/licenses',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdLicensesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['licenses']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdLicensesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['licenses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdLicensesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdLicensesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .licenses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['licenses']>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/licenses/{licenseId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrganizationIdLicensesLicenseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['licenses']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdLicensesLicenseIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .licenses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['licenses']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['licenses']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdLicensesLicenseIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdLicensesLicenseIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .licenses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdNetworksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/networks',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdNetworksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['networks']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdNetworksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .networks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['networks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdNetworksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdNetworksQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .networks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client
        .organizations(toValue(params))
        .networks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/openapiSpec', toValue(params)] as const
}

export function getOrganizationsOrganizationIdOpenapiSpecQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['openapiSpec']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdOpenapiSpecQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .openapiSpec.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['openapiSpec']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdOpenapiSpecQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdOpenapiSpecQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .openapiSpec.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdSamlRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/samlRoles', toValue(params)] as const
}

export function getOrganizationsOrganizationIdSamlRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['samlRoles']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdSamlRolesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .samlRoles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['samlRoles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdSamlRolesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdSamlRolesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .samlRoles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client
        .organizations(toValue(params))
        .samlRoles.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/samlRoles/{samlRoleId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .samlRoles(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['samlRoles']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdSamlRolesSamlRoleIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .samlRoles(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0]>,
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
        .organizations(toValue(params))
        .samlRoles(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['samlRoles']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/security/intrusionSettings',
    toValue(params),
  ] as const
}

export function getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .security.intrusionSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.organizations>['security']['intrusionSettings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdSecurityIntrusionSettingsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .security.intrusionSettings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/securityEvents',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdSecurityEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['securityEvents']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdSecurityEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .securityEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['securityEvents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdSecurityEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdSecurityEventsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .securityEvents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdSnmpQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return ['organizations', '/organizations/{organizationId}/snmp', toValue(params)] as const
}

export function getOrganizationsOrganizationIdSnmpQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['snmp']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdSnmpQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .snmp.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['snmp']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdSnmpQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdSnmpQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .snmp.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/thirdPartyVPNPeers',
    toValue(params),
  ] as const
}

export function getOrganizationsOrganizationIdThirdPartyVPNPeersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .thirdPartyVPNPeers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdThirdPartyVPNPeersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .thirdPartyVPNPeers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
        .organizations(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['thirdPartyVPNPeers']['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'organizations',
    '/organizations/{organizationId}/uplinksLossAndLatency',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOrganizationsOrganizationIdUplinksLossAndLatencyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .uplinksLossAndLatency.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['uplinksLossAndLatency']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrganizationIdUplinksLossAndLatencyQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .uplinksLossAndLatency.get({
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

export function getOrganizationsOrganizationIdVpnFirewallRulesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
) {
  return [
    'organizations',
    '/organizations/{organizationId}/vpnFirewallRules',
    toValue(params),
  ] as const
}

export function getOrganizationsOrganizationIdVpnFirewallRulesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrganizationIdVpnFirewallRulesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .vpnFirewallRules.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['vpnFirewallRules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrganizationIdVpnFirewallRulesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrganizationIdVpnFirewallRulesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .vpnFirewallRules.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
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
      const { data, error } = await client
        .organizations(toValue(params))
        .vpnFirewallRules.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
