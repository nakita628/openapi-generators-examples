import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetNOTICEHtmlGzKey() {
  return ['NOTICE.html.gz', '/NOTICE.html.gz'] as const
}

export function useGetNOTICEHtmlGz<
  TError = Exclude<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['NOTICE.html.gz']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNOTICEHtmlGzKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['NOTICE.html.gz'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNOTICEHtmlGz<
  TError = Exclude<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['NOTICE.html.gz']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNOTICEHtmlGzKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['NOTICE.html.gz']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['NOTICE.html.gz'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAssistantA11yModeKey() {
  return ['assistant', '/assistant/a11y_mode', 'POST'] as const
}

export function usePostAssistantA11yMode<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assistant.a11y_mode.post>[0]
      options?: Parameters<typeof client.assistant.a11y_mode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantA11yModeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assistant.a11y_mode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assistant.a11y_mode.post>[0]
        options?: Parameters<typeof client.assistant.a11y_mode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assistant.a11y_mode.post>[0]
            options?: Parameters<typeof client.assistant.a11y_mode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.a11y_mode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssistantAlarmsKey() {
  return ['assistant', '/assistant/alarms'] as const
}

export function useGetAssistantAlarms<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assistant.alarms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAssistantAlarmsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assistant.alarms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssistantAlarms<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assistant.alarms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAssistantAlarmsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.assistant.alarms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assistant.alarms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAssistantAlarmsDeleteKey() {
  return ['assistant', '/assistant/alarms/delete', 'POST'] as const
}

export function usePostAssistantAlarmsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assistant.alarms.delete.post>[0]
      options?: Parameters<typeof client.assistant.alarms.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantAlarmsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assistant.alarms.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assistant.alarms.delete.post>[0]
        options?: Parameters<typeof client.assistant.alarms.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assistant.alarms.delete.post>[0]
            options?: Parameters<typeof client.assistant.alarms.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.alarms.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssistantAlarmsVolumeKey() {
  return ['assistant', '/assistant/alarms/volume', 'POST'] as const
}

export function usePostAssistantAlarmsVolume<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assistant.alarms.volume.post>[0]
      options?: Parameters<typeof client.assistant.alarms.volume.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantAlarmsVolumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assistant.alarms.volume.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assistant.alarms.volume.post>[0]
        options?: Parameters<typeof client.assistant.alarms.volume.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assistant.alarms.volume.post>[0]
            options?: Parameters<typeof client.assistant.alarms.volume.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.alarms.volume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssistantCheckReadyStatusKey() {
  return ['assistant', '/assistant/check_ready_status', 'POST'] as const
}

export function usePostAssistantCheckReadyStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assistant.check_ready_status.post>[0]
      options?: Parameters<typeof client.assistant.check_ready_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantCheckReadyStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assistant.check_ready_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assistant.check_ready_status.post>[0]
        options?: Parameters<typeof client.assistant.check_ready_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assistant.check_ready_status.post>[0]
            options?: Parameters<typeof client.assistant.check_ready_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.check_ready_status.post(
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

export function getPostAssistantNotificationsKey() {
  return ['assistant', '/assistant/notifications', 'POST'] as const
}

export function usePostAssistantNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.assistant.notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assistant.notifications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.assistant.notifications.post>[0]
      options: Parameters<typeof client.assistant.notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assistant.notifications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.assistant.notifications.post>[0]
        options: Parameters<typeof client.assistant.notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.assistant.notifications.post>[0]
            options: Parameters<typeof client.assistant.notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssistantSetNightModeParamsKey() {
  return ['assistant', '/assistant/set_night_mode_params', 'POST'] as const
}

export function usePostAssistantSetNightModeParams<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assistant.set_night_mode_params.post>[0]
      options?: Parameters<typeof client.assistant.set_night_mode_params.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssistantSetNightModeParamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assistant.set_night_mode_params.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assistant.set_night_mode_params.post>[0]
        options?: Parameters<typeof client.assistant.set_night_mode_params.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assistant.set_night_mode_params.post>[0]
            options?: Parameters<typeof client.assistant.set_night_mode_params.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assistant.set_night_mode_params.post(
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

export function getPostBluetoothBondKey() {
  return ['bluetooth', '/bluetooth/bond', 'POST'] as const
}

export function usePostBluetoothBond<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.bond.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.bond.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bluetooth.bond.post>[0]
      options?: Parameters<typeof client.bluetooth.bond.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBluetoothBondKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bluetooth.bond.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bluetooth.bond.post>[0]
        options?: Parameters<typeof client.bluetooth.bond.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bluetooth.bond.post>[0]
            options?: Parameters<typeof client.bluetooth.bond.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bluetooth.bond.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBluetoothConnectKey() {
  return ['bluetooth', '/bluetooth/connect', 'POST'] as const
}

export function usePostBluetoothConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.connect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.connect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bluetooth.connect.post>[0]
      options?: Parameters<typeof client.bluetooth.connect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBluetoothConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bluetooth.connect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bluetooth.connect.post>[0]
        options?: Parameters<typeof client.bluetooth.connect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bluetooth.connect.post>[0]
            options?: Parameters<typeof client.bluetooth.connect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bluetooth.connect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBluetoothDiscoveryKey() {
  return ['bluetooth', '/bluetooth/discovery', 'POST'] as const
}

export function usePostBluetoothDiscovery<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.discovery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.discovery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bluetooth.discovery.post>[0]
      options?: Parameters<typeof client.bluetooth.discovery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBluetoothDiscoveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bluetooth.discovery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bluetooth.discovery.post>[0]
        options?: Parameters<typeof client.bluetooth.discovery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bluetooth.discovery.post>[0]
            options?: Parameters<typeof client.bluetooth.discovery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bluetooth.discovery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBluetoothGetBondedKey() {
  return ['bluetooth', '/bluetooth/get_bonded'] as const
}

export function useGetBluetoothGetBonded<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bluetooth.get_bonded.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBluetoothGetBondedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bluetooth.get_bonded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBluetoothGetBonded<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bluetooth.get_bonded.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBluetoothGetBondedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bluetooth.get_bonded.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bluetooth.get_bonded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBluetoothScanKey() {
  return ['bluetooth', '/bluetooth/scan', 'POST'] as const
}

export function usePostBluetoothScan<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.scan.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.bluetooth.scan.post>[0]
      options?: Parameters<typeof client.bluetooth.scan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBluetoothScanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bluetooth.scan.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.bluetooth.scan.post>[0]
        options?: Parameters<typeof client.bluetooth.scan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.bluetooth.scan.post>[0]
            options?: Parameters<typeof client.bluetooth.scan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bluetooth.scan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBluetoothScanResultsKey() {
  return ['bluetooth', '/bluetooth/scan_results'] as const
}

export function useGetBluetoothScanResults<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bluetooth.scan_results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBluetoothScanResultsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bluetooth.scan_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBluetoothScanResults<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bluetooth.scan_results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBluetoothScanResultsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.bluetooth.scan_results.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bluetooth.scan_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBluetoothStatusKey() {
  return ['bluetooth', '/bluetooth/status'] as const
}

export function useGetBluetoothStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bluetooth.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBluetoothStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bluetooth.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBluetoothStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.bluetooth.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.bluetooth.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBluetoothStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.bluetooth.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bluetooth.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfiguredNetworksKey() {
  return ['configured_networks', '/configured_networks'] as const
}

export function useGetConfiguredNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.configured_networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.configured_networks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.configured_networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfiguredNetworksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.configured_networks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configured_networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfiguredNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.configured_networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.configured_networks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.configured_networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfiguredNetworksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.configured_networks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.configured_networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConnectWifiKey() {
  return ['connect_wifi', '/connect_wifi', 'POST'] as const
}

export function usePostConnectWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.connect_wifi.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connect_wifi.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connect_wifi.post>[0]
      options?: Parameters<typeof client.connect_wifi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectWifiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connect_wifi.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connect_wifi.post>[0]
        options?: Parameters<typeof client.connect_wifi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connect_wifi.post>[0]
            options?: Parameters<typeof client.connect_wifi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connect_wifi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEurekaInfoKey(options: Parameters<typeof client.eureka_info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['eureka_info', '/eureka_info', keyArgs] as const
}

export function useGetEurekaInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.eureka_info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eureka_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEurekaInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eureka_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEurekaInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.eureka_info.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.eureka_info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEurekaInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eureka_info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eureka_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostForgetWifiKey() {
  return ['forget_wifi', '/forget_wifi', 'POST'] as const
}

export function usePostForgetWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.forget_wifi.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.forget_wifi.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.forget_wifi.post>[0]
      options?: Parameters<typeof client.forget_wifi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForgetWifiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.forget_wifi.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.forget_wifi.post>[0]
        options?: Parameters<typeof client.forget_wifi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.forget_wifi.post>[0]
            options?: Parameters<typeof client.forget_wifi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.forget_wifi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetAppDeviceIdKey() {
  return ['get_app_device_id', '/get_app_device_id', 'POST'] as const
}

export function usePostGetAppDeviceId<
  TError = Exclude<Awaited<ReturnType<typeof client.get_app_device_id.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.get_app_device_id.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.get_app_device_id.post>[0]
      options?: Parameters<typeof client.get_app_device_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAppDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.get_app_device_id.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.get_app_device_id.post>[0]
        options?: Parameters<typeof client.get_app_device_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.get_app_device_id.post>[0]
            options?: Parameters<typeof client.get_app_device_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.get_app_device_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIconPngKey() {
  return ['icon.png', '/icon.png'] as const
}

export function useGetIconPng<
  TError = Exclude<Awaited<ReturnType<(typeof client)['icon.png']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['icon.png']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIconPngKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['icon.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIconPng<
  TError = Exclude<Awaited<ReturnType<(typeof client)['icon.png']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['icon.png']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIconPngKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['icon.png']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['icon.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOfferKey() {
  return ['offer', '/offer'] as const
}

export function useGetOffer<
  TError = Exclude<Awaited<ReturnType<typeof client.offer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetOfferKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOffer<
  TError = Exclude<Awaited<ReturnType<typeof client.offer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.offer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetOfferKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.offer.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.offer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRebootKey() {
  return ['reboot', '/reboot', 'POST'] as const
}

export function usePostReboot<
  TError = Exclude<Awaited<ReturnType<typeof client.reboot.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reboot.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reboot.post>[0]
      options?: Parameters<typeof client.reboot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reboot.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reboot.post>[0]
        options?: Parameters<typeof client.reboot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reboot.post>[0]
            options?: Parameters<typeof client.reboot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reboot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScanResultsKey() {
  return ['scan_results', '/scan_results'] as const
}

export function useGetScanResults<
  TError = Exclude<Awaited<ReturnType<typeof client.scan_results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scan_results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScanResultsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scan_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScanResults<
  TError = Exclude<Awaited<ReturnType<typeof client.scan_results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scan_results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetScanResultsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scan_results.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scan_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScanWifiKey() {
  return ['scan_wifi', '/scan_wifi', 'POST'] as const
}

export function usePostScanWifi<
  TError = Exclude<Awaited<ReturnType<typeof client.scan_wifi.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scan_wifi.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.scan_wifi.post>[0]
      options?: Parameters<typeof client.scan_wifi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScanWifiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scan_wifi.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.scan_wifi.post>[0]
        options?: Parameters<typeof client.scan_wifi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.scan_wifi.post>[0]
            options?: Parameters<typeof client.scan_wifi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scan_wifi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetEurekaInfoKey() {
  return ['set_eureka_info', '/set_eureka_info', 'POST'] as const
}

export function usePostSetEurekaInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.set_eureka_info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.set_eureka_info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.set_eureka_info.post>[0]
      options?: Parameters<typeof client.set_eureka_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetEurekaInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.set_eureka_info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.set_eureka_info.post>[0]
        options?: Parameters<typeof client.set_eureka_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.set_eureka_info.post>[0]
            options?: Parameters<typeof client.set_eureka_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.set_eureka_info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSupportedLocalesKey() {
  return ['supported_locales', '/supported_locales'] as const
}

export function useGetSupportedLocales<
  TError = Exclude<Awaited<ReturnType<typeof client.supported_locales.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.supported_locales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSupportedLocalesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.supported_locales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSupportedLocales<
  TError = Exclude<Awaited<ReturnType<typeof client.supported_locales.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.supported_locales.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSupportedLocalesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.supported_locales.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.supported_locales.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSupportedTimezonesKey() {
  return ['supported_timezones', '/supported_timezones'] as const
}

export function useGetSupportedTimezones<
  TError = Exclude<Awaited<ReturnType<typeof client.supported_timezones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.supported_timezones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.supported_timezones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSupportedTimezonesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.supported_timezones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.supported_timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSupportedTimezones<
  TError = Exclude<Awaited<ReturnType<typeof client.supported_timezones.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.supported_timezones.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.supported_timezones.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSupportedTimezonesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.supported_timezones.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.supported_timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTestInternetDownloadSpeedKey() {
  return ['test_internet_download_speed', '/test_internet_download_speed', 'POST'] as const
}

export function usePostTestInternetDownloadSpeed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.test_internet_download_speed.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.test_internet_download_speed.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.test_internet_download_speed.post>[0]
      options?: Parameters<typeof client.test_internet_download_speed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTestInternetDownloadSpeedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.test_internet_download_speed.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.test_internet_download_speed.post>[0]
        options?: Parameters<typeof client.test_internet_download_speed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.test_internet_download_speed.post>[0]
            options?: Parameters<typeof client.test_internet_download_speed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.test_internet_download_speed.post(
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

export function getPostUserEqSetEqualizerKey() {
  return ['user_eq', '/user_eq/set_equalizer', 'POST'] as const
}

export function usePostUserEqSetEqualizer<
  TError = Exclude<Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user_eq.set_equalizer.post>[0]
      options?: Parameters<typeof client.user_eq.set_equalizer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserEqSetEqualizerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.user_eq.set_equalizer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user_eq.set_equalizer.post>[0]
        options?: Parameters<typeof client.user_eq.set_equalizer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user_eq.set_equalizer.post>[0]
            options?: Parameters<typeof client.user_eq.set_equalizer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user_eq.set_equalizer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
