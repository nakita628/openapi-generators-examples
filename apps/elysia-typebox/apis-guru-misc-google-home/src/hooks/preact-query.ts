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

export function getNOTICEHtmlGzKey() {
  return ['NOTICE.html.gz'] as const
}

export function getAssistantKey() {
  return ['assistant'] as const
}

export function getBluetoothKey() {
  return ['bluetooth'] as const
}

export function getConfiguredNetworksKey() {
  return ['configured_networks'] as const
}

export function getConnectWifiKey() {
  return ['connect_wifi'] as const
}

export function getEurekaInfoKey() {
  return ['eureka_info'] as const
}

export function getForgetWifiKey() {
  return ['forget_wifi'] as const
}

export function getGetAppDeviceIdKey() {
  return ['get_app_device_id'] as const
}

export function getIconPngKey() {
  return ['icon.png'] as const
}

export function getOfferKey() {
  return ['offer'] as const
}

export function getRebootKey() {
  return ['reboot'] as const
}

export function getScanResultsKey() {
  return ['scan_results'] as const
}

export function getScanWifiKey() {
  return ['scan_wifi'] as const
}

export function getSetEurekaInfoKey() {
  return ['set_eureka_info'] as const
}

export function getSupportedLocalesKey() {
  return ['supported_locales'] as const
}

export function getSupportedTimezonesKey() {
  return ['supported_timezones'] as const
}

export function getTestInternetDownloadSpeedKey() {
  return ['test_internet_download_speed'] as const
}

export function getUserEqKey() {
  return ['user_eq'] as const
}

export function getNOTICEHtmlGzQueryKey() {
  return ['NOTICE.html.gz', '/NOTICE.html.gz'] as const
}

export function getNOTICEHtmlGzQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['NOTICE.html.gz']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNOTICEHtmlGzQueryKey>
  >({
    queryKey: getNOTICEHtmlGzQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['NOTICE.html.gz'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNOTICEHtmlGz<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNOTICEHtmlGzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['NOTICE.html.gz']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNOTICEHtmlGzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNOTICEHtmlGz<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNOTICEHtmlGzQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['NOTICE.html.gz']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNOTICEHtmlGzQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssistantA11yModeMutationKey() {
  return ['assistant', '/assistant/a11y_mode', 'POST'] as const
}

export function getPostAssistantA11yModeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assistant.a11y_mode.post>[0]
      options?: Parameters<typeof client.assistant.a11y_mode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantA11yModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.a11y_mode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistantA11yMode<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.assistant.a11y_mode.post>[0]
          options?: Parameters<typeof client.assistant.a11y_mode.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantA11yModeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAssistantAlarmsQueryKey() {
  return ['assistant', '/assistant/alarms'] as const
}

export function getAssistantAlarmsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.get>>['error'], null>,
>(options?: Parameters<typeof client.assistant.alarms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssistantAlarmsQueryKey>
  >({
    queryKey: getAssistantAlarmsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assistant.alarms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssistantAlarms<
  TData = Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssistantAlarmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assistant.alarms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAssistantAlarmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssistantAlarms<
  TData = Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssistantAlarmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.assistant.alarms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAssistantAlarmsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAssistantAlarmsDeleteMutationKey() {
  return ['assistant', '/assistant/alarms/delete', 'POST'] as const
}

export function getPostAssistantAlarmsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assistant.alarms.delete.post>[0]
      options?: Parameters<typeof client.assistant.alarms.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantAlarmsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.alarms.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistantAlarmsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.assistant.alarms.delete.post>[0]
          options?: Parameters<typeof client.assistant.alarms.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantAlarmsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssistantAlarmsVolumeMutationKey() {
  return ['assistant', '/assistant/alarms/volume', 'POST'] as const
}

export function getPostAssistantAlarmsVolumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assistant.alarms.volume.post>[0]
      options?: Parameters<typeof client.assistant.alarms.volume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantAlarmsVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.alarms.volume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistantAlarmsVolume<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.assistant.alarms.volume.post>[0]
          options?: Parameters<typeof client.assistant.alarms.volume.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantAlarmsVolumeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssistantCheckReadyStatusMutationKey() {
  return ['assistant', '/assistant/check_ready_status', 'POST'] as const
}

export function getPostAssistantCheckReadyStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assistant.check_ready_status.post>[0]
      options?: Parameters<typeof client.assistant.check_ready_status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantCheckReadyStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.check_ready_status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistantCheckReadyStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.assistant.check_ready_status.post>[0]
          options?: Parameters<typeof client.assistant.check_ready_status.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantCheckReadyStatusMutationOptions<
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

export function getPostAssistantNotificationsMutationKey() {
  return ['assistant', '/assistant/notifications', 'POST'] as const
}

export function getPostAssistantNotificationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assistant.notifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.assistant.notifications.post>[0]
      options: Parameters<typeof client.assistant.notifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistantNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.notifications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.assistant.notifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.assistant.notifications.post>[0]
          options: Parameters<typeof client.assistant.notifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssistantSetNightModeParamsMutationKey() {
  return ['assistant', '/assistant/set_night_mode_params', 'POST'] as const
}

export function getPostAssistantSetNightModeParamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.assistant.set_night_mode_params.post>[0]
      options?: Parameters<typeof client.assistant.set_night_mode_params.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssistantSetNightModeParamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assistant.set_night_mode_params.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssistantSetNightModeParams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.assistant.set_night_mode_params.post>[0]
          options?: Parameters<typeof client.assistant.set_night_mode_params.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssistantSetNightModeParamsMutationOptions<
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

export function getPostBluetoothBondMutationKey() {
  return ['bluetooth', '/bluetooth/bond', 'POST'] as const
}

export function getPostBluetoothBondMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.bond.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.bond.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bluetooth.bond.post>[0]
      options?: Parameters<typeof client.bluetooth.bond.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBluetoothBondMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bluetooth.bond.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBluetoothBond<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.bond.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bluetooth.bond.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bluetooth.bond.post>[0]
          options?: Parameters<typeof client.bluetooth.bond.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBluetoothBondMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBluetoothConnectMutationKey() {
  return ['bluetooth', '/bluetooth/connect', 'POST'] as const
}

export function getPostBluetoothConnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.connect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bluetooth.connect.post>[0]
      options?: Parameters<typeof client.bluetooth.connect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBluetoothConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bluetooth.connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBluetoothConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bluetooth.connect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bluetooth.connect.post>[0]
          options?: Parameters<typeof client.bluetooth.connect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBluetoothConnectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBluetoothDiscoveryMutationKey() {
  return ['bluetooth', '/bluetooth/discovery', 'POST'] as const
}

export function getPostBluetoothDiscoveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.discovery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.discovery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bluetooth.discovery.post>[0]
      options?: Parameters<typeof client.bluetooth.discovery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBluetoothDiscoveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bluetooth.discovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBluetoothDiscovery<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.discovery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.bluetooth.discovery.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.bluetooth.discovery.post>[0]
          options?: Parameters<typeof client.bluetooth.discovery.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBluetoothDiscoveryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBluetoothGetBondedQueryKey() {
  return ['bluetooth', '/bluetooth/get_bonded'] as const
}

export function getBluetoothGetBondedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>['error'], null>,
>(options?: Parameters<typeof client.bluetooth.get_bonded.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBluetoothGetBondedQueryKey>
  >({
    queryKey: getBluetoothGetBondedQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bluetooth.get_bonded.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBluetoothGetBonded<
  TData = Extract<
    Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBluetoothGetBondedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bluetooth.get_bonded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBluetoothGetBondedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBluetoothGetBonded<
  TData = Extract<
    Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBluetoothGetBondedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bluetooth.get_bonded.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBluetoothGetBondedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBluetoothScanMutationKey() {
  return ['bluetooth', '/bluetooth/scan', 'POST'] as const
}

export function getPostBluetoothScanMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.scan.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.bluetooth.scan.post>[0]
      options?: Parameters<typeof client.bluetooth.scan.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBluetoothScanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bluetooth.scan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBluetoothScan<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.bluetooth.scan.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.bluetooth.scan.post>[0]
          options?: Parameters<typeof client.bluetooth.scan.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBluetoothScanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBluetoothScanResultsQueryKey() {
  return ['bluetooth', '/bluetooth/scan_results'] as const
}

export function getBluetoothScanResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>['error'], null>,
>(options?: Parameters<typeof client.bluetooth.scan_results.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBluetoothScanResultsQueryKey>
  >({
    queryKey: getBluetoothScanResultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bluetooth.scan_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBluetoothScanResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBluetoothScanResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bluetooth.scan_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBluetoothScanResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBluetoothScanResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBluetoothScanResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bluetooth.scan_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBluetoothScanResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBluetoothStatusQueryKey() {
  return ['bluetooth', '/bluetooth/status'] as const
}

export function getBluetoothStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.status.get>>['error'], null>,
>(options?: Parameters<typeof client.bluetooth.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBluetoothStatusQueryKey>
  >({
    queryKey: getBluetoothStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bluetooth.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBluetoothStatus<
  TData = Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBluetoothStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bluetooth.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBluetoothStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBluetoothStatus<
  TData = Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBluetoothStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.bluetooth.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBluetoothStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfiguredNetworksQueryKey() {
  return ['configured_networks', '/configured_networks'] as const
}

export function getConfiguredNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.configured_networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configured_networks.get>>['error'], null>,
>(options?: Parameters<typeof client.configured_networks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.configured_networks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfiguredNetworksQueryKey>
  >({
    queryKey: getConfiguredNetworksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configured_networks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfiguredNetworks<
  TData = Extract<
    Awaited<ReturnType<typeof client.configured_networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configured_networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configured_networks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfiguredNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configured_networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfiguredNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfiguredNetworks<
  TData = Extract<
    Awaited<ReturnType<typeof client.configured_networks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configured_networks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.configured_networks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfiguredNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.configured_networks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfiguredNetworksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostConnectWifiMutationKey() {
  return ['connect_wifi', '/connect_wifi', 'POST'] as const
}

export function getPostConnectWifiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect_wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.connect_wifi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.connect_wifi.post>[0]
      options?: Parameters<typeof client.connect_wifi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectWifiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connect_wifi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.connect_wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.connect_wifi.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.connect_wifi.post>[0]
          options?: Parameters<typeof client.connect_wifi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConnectWifiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEurekaInfoQueryKey(options: Parameters<typeof client.eureka_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eureka_info', '/eureka_info', keyArgs] as const
}

export function getEurekaInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eureka_info.get>>['error'], null>,
>(options: Parameters<typeof client.eureka_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEurekaInfoQueryKey>
  >({
    queryKey: getEurekaInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.eureka_info.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEurekaInfo<
  TData = Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eureka_info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEurekaInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eureka_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getEurekaInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEurekaInfo<
  TData = Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.eureka_info.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEurekaInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.eureka_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getEurekaInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostForgetWifiMutationKey() {
  return ['forget_wifi', '/forget_wifi', 'POST'] as const
}

export function getPostForgetWifiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.forget_wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.forget_wifi.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.forget_wifi.post>[0]
      options?: Parameters<typeof client.forget_wifi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForgetWifiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forget_wifi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForgetWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.forget_wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.forget_wifi.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.forget_wifi.post>[0]
          options?: Parameters<typeof client.forget_wifi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostForgetWifiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGetAppDeviceIdMutationKey() {
  return ['get_app_device_id', '/get_app_device_id', 'POST'] as const
}

export function getPostGetAppDeviceIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.get_app_device_id.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.get_app_device_id.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.get_app_device_id.post>[0]
      options?: Parameters<typeof client.get_app_device_id.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAppDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.get_app_device_id.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGetAppDeviceId<
  TError = Exclude<Awaited<ReturnType<typeof client.get_app_device_id.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.get_app_device_id.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.get_app_device_id.post>[0]
          options?: Parameters<typeof client.get_app_device_id.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGetAppDeviceIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIconPngQueryKey() {
  return ['icon.png', '/icon.png'] as const
}

export function getIconPngQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['icon.png']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['icon.png']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIconPngQueryKey>
  >({
    queryKey: getIconPngQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['icon.png'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIconPng<
  TData = Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['icon.png']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIconPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['icon.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIconPngQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIconPng<
  TData = Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['icon.png']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIconPngQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['icon.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIconPngQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOfferQueryKey() {
  return ['offer', '/offer'] as const
}

export function getOfferQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offer.get>>['error'], null>,
>(options?: Parameters<typeof client.offer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOfferQueryKey>
  >({
    queryKey: getOfferQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.offer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOffer<
  TData = Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOfferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOffer<
  TData = Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.offer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOfferQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.offer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOfferQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRebootMutationKey() {
  return ['reboot', '/reboot', 'POST'] as const
}

export function getPostRebootMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reboot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reboot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reboot.post>[0]
      options?: Parameters<typeof client.reboot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reboot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReboot<
  TError = Exclude<Awaited<ReturnType<typeof client.reboot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reboot.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reboot.post>[0]
          options?: Parameters<typeof client.reboot.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRebootMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScanResultsQueryKey() {
  return ['scan_results', '/scan_results'] as const
}

export function getScanResultsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scan_results.get>>['error'], null>,
>(options?: Parameters<typeof client.scan_results.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScanResultsQueryKey>
  >({
    queryKey: getScanResultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scan_results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScanResults<
  TData = Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scan_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScanResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scan_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScanResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScanResults<
  TData = Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scan_results.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScanResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scan_results.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScanResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScanWifiMutationKey() {
  return ['scan_wifi', '/scan_wifi', 'POST'] as const
}

export function getPostScanWifiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scan_wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scan_wifi.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.scan_wifi.post>[0]
      options?: Parameters<typeof client.scan_wifi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScanWifiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scan_wifi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScanWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.scan_wifi.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scan_wifi.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.scan_wifi.post>[0]
          options?: Parameters<typeof client.scan_wifi.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScanWifiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSetEurekaInfoMutationKey() {
  return ['set_eureka_info', '/set_eureka_info', 'POST'] as const
}

export function getPostSetEurekaInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.set_eureka_info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.set_eureka_info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.set_eureka_info.post>[0]
      options?: Parameters<typeof client.set_eureka_info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSetEurekaInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.set_eureka_info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSetEurekaInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.set_eureka_info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.set_eureka_info.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.set_eureka_info.post>[0]
          options?: Parameters<typeof client.set_eureka_info.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSetEurekaInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSupportedLocalesQueryKey() {
  return ['supported_locales', '/supported_locales'] as const
}

export function getSupportedLocalesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_locales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_locales.get>>['error'], null>,
>(options?: Parameters<typeof client.supported_locales.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSupportedLocalesQueryKey>
  >({
    queryKey: getSupportedLocalesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.supported_locales.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupportedLocales<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_locales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_locales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedLocalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.supported_locales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSupportedLocalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSupportedLocales<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_locales.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_locales.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedLocalesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.supported_locales.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSupportedLocalesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSupportedTimezonesQueryKey() {
  return ['supported_timezones', '/supported_timezones'] as const
}

export function getSupportedTimezonesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_timezones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_timezones.get>>['error'], null>,
>(options?: Parameters<typeof client.supported_timezones.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.supported_timezones.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSupportedTimezonesQueryKey>
  >({
    queryKey: getSupportedTimezonesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.supported_timezones.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSupportedTimezones<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_timezones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_timezones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.supported_timezones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedTimezonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.supported_timezones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSupportedTimezonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSupportedTimezones<
  TData = Extract<
    Awaited<ReturnType<typeof client.supported_timezones.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.supported_timezones.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.supported_timezones.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSupportedTimezonesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.supported_timezones.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSupportedTimezonesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTestInternetDownloadSpeedMutationKey() {
  return ['test_internet_download_speed', '/test_internet_download_speed', 'POST'] as const
}

export function getPostTestInternetDownloadSpeedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.test_internet_download_speed.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.test_internet_download_speed.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.test_internet_download_speed.post>[0]
      options?: Parameters<typeof client.test_internet_download_speed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTestInternetDownloadSpeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.test_internet_download_speed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTestInternetDownloadSpeed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.test_internet_download_speed.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.test_internet_download_speed.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.test_internet_download_speed.post>[0]
          options?: Parameters<typeof client.test_internet_download_speed.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTestInternetDownloadSpeedMutationOptions<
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

export function getPostUserEqSetEqualizerMutationKey() {
  return ['user_eq', '/user_eq/set_equalizer', 'POST'] as const
}

export function getPostUserEqSetEqualizerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user_eq.set_equalizer.post>[0]
      options?: Parameters<typeof client.user_eq.set_equalizer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserEqSetEqualizerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user_eq.set_equalizer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserEqSetEqualizer<
  TError = Exclude<Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.user_eq.set_equalizer.post>[0]
          options?: Parameters<typeof client.user_eq.set_equalizer.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserEqSetEqualizerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
