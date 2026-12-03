import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDeviceKey() {
  return ['device'] as const
}

export function getFirmwareKey() {
  return ['firmware'] as const
}

export function getPostDeviceDetectKey() {
  return ['device', '/device/detect', 'POST'] as const
}

export function usePostDeviceDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.device.detect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.device.detect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.device.detect.post>[0]
      options?: Parameters<typeof client.device.detect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceDetectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.device.detect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.device.detect.post>[0]
        options?: Parameters<typeof client.device.detect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.device.detect.post>[0]
            options?: Parameters<typeof client.device.detect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.device.detect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashAccountsKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/accounts', params] as const
}

export function useGetFirmwareFirmwareHashAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashAccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['accounts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashAccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashConfigIssuesKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/config-issues', params] as const
}

export function useGetFirmwareFirmwareHashConfigIssues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashConfigIssuesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['config-issues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashConfigIssues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['config-issues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashConfigIssuesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['config-issues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['config-issues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashExpiredCertsKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/expired-certs', params] as const
}

export function useGetFirmwareFirmwareHashExpiredCerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashExpiredCertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['expired-certs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashExpiredCerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['expired-certs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashExpiredCertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['expired-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['expired-certs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashPrivateKeysKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/private-keys', params] as const
}

export function useGetFirmwareFirmwareHashPrivateKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashPrivateKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['private-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashPrivateKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['private-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashPrivateKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['private-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['private-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashRiskKey(params: Parameters<typeof client.firmware>[0]) {
  return ['firmware', '/firmware/{firmware_hash}/risk', params] as const
}

export function useGetFirmwareFirmwareHashRisk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashRiskKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params).risk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashRisk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['risk']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashRiskKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['risk']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params).risk.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashWeakCertsKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/weak-certs', params] as const
}

export function useGetFirmwareFirmwareHashWeakCerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashWeakCertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['weak-certs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashWeakCerts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['weak-certs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashWeakCertsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-certs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['weak-certs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFirmwareFirmwareHashWeakKeysKey(
  params: Parameters<typeof client.firmware>[0],
) {
  return ['firmware', '/firmware/{firmware_hash}/weak-keys', params] as const
}

export function useGetFirmwareFirmwareHashWeakKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashWeakKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['weak-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFirmwareFirmwareHashWeakKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.firmware>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.firmware>['weak-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFirmwareFirmwareHashWeakKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.firmware>['weak-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.firmware(params)['weak-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
