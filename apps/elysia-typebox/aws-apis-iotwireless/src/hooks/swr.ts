import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDestinationsKey() {
  return ['destinations'] as const
}

export function getDeviceProfilesKey() {
  return ['device-profiles'] as const
}

export function getEventConfigurationsResourceTypeKey() {
  return ['event-configurations#resourceType'] as const
}

export function getEventConfigurationsResourceTypesKey() {
  return ['event-configurations-resource-types'] as const
}

export function getFuotaTasksKey() {
  return ['fuota-tasks'] as const
}

export function getLogLevelsKey() {
  return ['log-levels'] as const
}

export function getMulticastGroupsKey() {
  return ['multicast-groups'] as const
}

export function getNetworkAnalyzerConfigurationsKey() {
  return ['network-analyzer-configurations'] as const
}

export function getPartnerAccountsKey() {
  return ['partner-accounts'] as const
}

export function getPositionConfigurationsKey() {
  return ['position-configurations'] as const
}

export function getPositionEstimateKey() {
  return ['position-estimate'] as const
}

export function getServiceEndpointKey() {
  return ['service-endpoint'] as const
}

export function getServiceProfilesKey() {
  return ['service-profiles'] as const
}

export function getTagsResourceArnKey() {
  return ['tags#resourceArn'] as const
}

export function getTagsResourceArnTagKeysKey() {
  return ['tags#resourceArn&tagKeys'] as const
}

export function getWirelessDevicesKey() {
  return ['wireless-devices'] as const
}

export function getWirelessGatewayTaskDefinitionsKey() {
  return ['wireless-gateway-task-definitions'] as const
}

export function getWirelessGatewaysKey() {
  return ['wireless-gateways'] as const
}

export function getWirelessDeviceImportTaskKey() {
  return ['wireless_device_import_task'] as const
}

export function getWirelessDeviceImportTaskIdKey() {
  return ['wireless_device_import_task#id'] as const
}

export function getWirelessDeviceImportTasksKey() {
  return ['wireless_device_import_tasks'] as const
}

export function getWirelessSingleDeviceImportTaskKey() {
  return ['wireless_single_device_import_task'] as const
}

export function getGetPartnerAccountsKey(
  options?: Parameters<(typeof client)['partner-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partner-accounts', '/partner-accounts', keyArgs] as const
}

export function useGetPartnerAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['partner-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartnerAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['partner-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPartnerAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['partner-accounts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPartnerAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['partner-accounts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPartnerAccountsKey() {
  return ['partner-accounts', '/partner-accounts', 'POST'] as const
}

export function usePostPartnerAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['partner-accounts']['post']>[0]
      options?: Parameters<(typeof client)['partner-accounts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartnerAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['partner-accounts']['post']>[0]
        options?: Parameters<(typeof client)['partner-accounts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['partner-accounts']['post']>[0]
            options?: Parameters<(typeof client)['partner-accounts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['partner-accounts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutFuotaTasksIdMulticastGroupKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/multicast-group', 'PUT'] as const
}

export function usePutFuotaTasksIdMulticastGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFuotaTasksIdMulticastGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']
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
              ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params)['multicast-group'].put(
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

export function getPutFuotaTasksIdWirelessDeviceKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/wireless-device', 'PUT'] as const
}

export function usePutFuotaTasksIdWirelessDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFuotaTasksIdWirelessDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']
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
              ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params)['wireless-device'].put(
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

export function getPutMulticastGroupsIdWirelessDeviceKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/wireless-device', 'PUT'] as const
}

export function usePutMulticastGroupsIdWirelessDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMulticastGroupsIdWirelessDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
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
              ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params)['wireless-device'].put(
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

export function getPutWirelessDevicesIdThingKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/thing', 'PUT'] as const
}

export function usePutWirelessDevicesIdThing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWirelessDevicesIdThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).thing.put(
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

export function getDeleteWirelessDevicesIdThingKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/thing', 'DELETE'] as const
}

export function useDeleteWirelessDevicesIdThing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessDevicesIdThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-devices']>['thing']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).thing.delete(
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

export function getGetWirelessGatewaysIdCertificateKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/certificate', params] as const
}

export function useGetWirelessGatewaysIdCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdCertificateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateways'](params).certificate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGatewaysIdCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdCertificateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateways'](params).certificate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutWirelessGatewaysIdCertificateKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/certificate', 'PUT'] as const
}

export function usePutWirelessGatewaysIdCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWirelessGatewaysIdCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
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
              ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).certificate.put(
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

export function getDeleteWirelessGatewaysIdCertificateKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/certificate', 'DELETE'] as const
}

export function useDeleteWirelessGatewaysIdCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessGatewaysIdCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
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
              ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).certificate.delete(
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

export function getPutWirelessGatewaysIdThingKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/thing', 'PUT'] as const
}

export function usePutWirelessGatewaysIdThing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutWirelessGatewaysIdThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateways']>['thing']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).thing.put(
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

export function getDeleteWirelessGatewaysIdThingKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/thing', 'DELETE'] as const
}

export function useDeleteWirelessGatewaysIdThing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessGatewaysIdThingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[1]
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
              ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).thing.delete(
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

export function getGetMulticastGroupsIdSessionKey(
  params: Parameters<(typeof client)['multicast-groups']>[0],
) {
  return ['multicast-groups', '/multicast-groups/{Id}/session', params] as const
}

export function useGetMulticastGroupsIdSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMulticastGroupsIdSessionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['multicast-groups'](params).session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMulticastGroupsIdSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMulticastGroupsIdSessionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['multicast-groups'](params).session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutMulticastGroupsIdSessionKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/session', 'PUT'] as const
}

export function usePutMulticastGroupsIdSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMulticastGroupsIdSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['multicast-groups']>['session']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).session.put(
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

export function getDeleteMulticastGroupsIdSessionKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/session', 'DELETE'] as const
}

export function useDeleteMulticastGroupsIdSession<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['multicast-groups']>['session']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMulticastGroupsIdSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['multicast-groups']>['session']['delete']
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
              ReturnType<(typeof client)['multicast-groups']>['session']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['multicast-groups']>['session']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).session.delete(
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

export function getGetDestinationsKey(options?: Parameters<typeof client.destinations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['destinations', '/destinations', keyArgs] as const
}

export function useGetDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDestinationsKey() {
  return ['destinations', '/destinations', 'POST'] as const
}

export function usePostDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.destinations.post>[0]
      options?: Parameters<typeof client.destinations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.destinations.post>[0]
        options?: Parameters<typeof client.destinations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.destinations.post>[0]
            options?: Parameters<typeof client.destinations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.destinations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceProfilesKey(
  options?: Parameters<(typeof client)['device-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['device-profiles', '/device-profiles', keyArgs] as const
}

export function useGetDeviceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['device-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['device-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeviceProfilesKey() {
  return ['device-profiles', '/device-profiles', 'POST'] as const
}

export function usePostDeviceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['device-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['device-profiles']['post']>[0]
      options?: Parameters<(typeof client)['device-profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeviceProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['device-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['device-profiles']['post']>[0]
        options?: Parameters<(typeof client)['device-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['device-profiles']['post']>[0]
            options?: Parameters<(typeof client)['device-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['device-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFuotaTasksKey(
  options?: Parameters<(typeof client)['fuota-tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fuota-tasks', '/fuota-tasks', keyArgs] as const
}

export function useGetFuotaTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['fuota-tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFuotaTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fuota-tasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFuotaTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['fuota-tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFuotaTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fuota-tasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFuotaTasksKey() {
  return ['fuota-tasks', '/fuota-tasks', 'POST'] as const
}

export function usePostFuotaTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['fuota-tasks']['post']>[0]
      options?: Parameters<(typeof client)['fuota-tasks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFuotaTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['fuota-tasks']['post']>[0]
        options?: Parameters<(typeof client)['fuota-tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['fuota-tasks']['post']>[0]
            options?: Parameters<(typeof client)['fuota-tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMulticastGroupsKey(
  options?: Parameters<(typeof client)['multicast-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['multicast-groups', '/multicast-groups', keyArgs] as const
}

export function useGetMulticastGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['multicast-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMulticastGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['multicast-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMulticastGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['multicast-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMulticastGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['multicast-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMulticastGroupsKey() {
  return ['multicast-groups', '/multicast-groups', 'POST'] as const
}

export function usePostMulticastGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['multicast-groups']['post']>[0]
      options?: Parameters<(typeof client)['multicast-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMulticastGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['multicast-groups']['post']>[0]
        options?: Parameters<(typeof client)['multicast-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['multicast-groups']['post']>[0]
            options?: Parameters<(typeof client)['multicast-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNetworkAnalyzerConfigurationsKey(
  options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network-analyzer-configurations', '/network-analyzer-configurations', keyArgs] as const
}

export function useGetNetworkAnalyzerConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworkAnalyzerConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['network-analyzer-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworkAnalyzerConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworkAnalyzerConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['network-analyzer-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostNetworkAnalyzerConfigurationsKey() {
  return ['network-analyzer-configurations', '/network-analyzer-configurations', 'POST'] as const
}

export function usePostNetworkAnalyzerConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['network-analyzer-configurations']['post']>[0]
      options?: Parameters<(typeof client)['network-analyzer-configurations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetworkAnalyzerConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['network-analyzer-configurations']['post']>[0]
        options?: Parameters<(typeof client)['network-analyzer-configurations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['network-analyzer-configurations']['post']>[0]
            options?: Parameters<(typeof client)['network-analyzer-configurations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['network-analyzer-configurations'].post(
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

export function getGetServiceProfilesKey(
  options?: Parameters<(typeof client)['service-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service-profiles', '/service-profiles', keyArgs] as const
}

export function useGetServiceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-profiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostServiceProfilesKey() {
  return ['service-profiles', '/service-profiles', 'POST'] as const
}

export function usePostServiceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['service-profiles']['post']>[0]
      options?: Parameters<(typeof client)['service-profiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostServiceProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['service-profiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['service-profiles']['post']>[0]
        options?: Parameters<(typeof client)['service-profiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['service-profiles']['post']>[0]
            options?: Parameters<(typeof client)['service-profiles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['service-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWirelessDevicesKey(
  options?: Parameters<(typeof client)['wireless-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless-devices', '/wireless-devices', keyArgs] as const
}

export function useGetWirelessDevices<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['wireless-devices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-devices'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDevices<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['wireless-devices']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-devices'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWirelessDevicesKey() {
  return ['wireless-devices', '/wireless-devices', 'POST'] as const
}

export function usePostWirelessDevices<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['wireless-devices']['post']>[0]
      options?: Parameters<(typeof client)['wireless-devices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['wireless-devices']['post']>[0]
        options?: Parameters<(typeof client)['wireless-devices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['wireless-devices']['post']>[0]
            options?: Parameters<(typeof client)['wireless-devices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWirelessGatewaysKey(
  options?: Parameters<(typeof client)['wireless-gateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless-gateways', '/wireless-gateways', keyArgs] as const
}

export function useGetWirelessGateways<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['wireless-gateways']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-gateways'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGateways<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['wireless-gateways']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-gateways'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWirelessGatewaysKey() {
  return ['wireless-gateways', '/wireless-gateways', 'POST'] as const
}

export function usePostWirelessGateways<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['wireless-gateways']['post']>[0]
      options?: Parameters<(typeof client)['wireless-gateways']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessGatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['wireless-gateways']['post']>[0]
        options?: Parameters<(typeof client)['wireless-gateways']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['wireless-gateways']['post']>[0]
            options?: Parameters<(typeof client)['wireless-gateways']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWirelessGatewaysIdTasksKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/tasks', params] as const
}

export function useGetWirelessGatewaysIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-gateways'](params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGatewaysIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdTasksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-gateways'](params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWirelessGatewaysIdTasksKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/tasks', 'POST'] as const
}

export function usePostWirelessGatewaysIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessGatewaysIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).tasks.post(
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

export function getDeleteWirelessGatewaysIdTasksKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/tasks', 'DELETE'] as const
}

export function useDeleteWirelessGatewaysIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessGatewaysIdTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[1]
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
              ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).tasks.delete(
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

export function getGetWirelessGatewayTaskDefinitionsKey(
  options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions',
    keyArgs,
  ] as const
}

export function useGetWirelessGatewayTaskDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewayTaskDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-gateway-task-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGatewayTaskDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewayTaskDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-gateway-task-definitions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWirelessGatewayTaskDefinitionsKey() {
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions',
    'POST',
  ] as const
}

export function usePostWirelessGatewayTaskDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[0]
      options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessGatewayTaskDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[0]
        options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[0]
            options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateway-task-definitions'].post(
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

export function getGetDestinationsNameKey(params: Parameters<typeof client.destinations>[0]) {
  return ['destinations', '/destinations/{Name}', params] as const
}

export function useGetDestinationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDestinationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDestinationsNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.destinations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDestinationsNameKey() {
  return ['destinations', '/destinations/{Name}', 'DELETE'] as const
}

export function useDeleteDestinationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDestinationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.destinations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDestinationsNameKey() {
  return ['destinations', '/destinations/{Name}', 'PATCH'] as const
}

export function usePatchDestinationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.destinations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.destinations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDestinationsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.destinations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.destinations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.destinations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.destinations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.destinations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeviceProfilesIdKey(
  params: Parameters<(typeof client)['device-profiles']>[0],
) {
  return ['device-profiles', '/device-profiles/{Id}', params] as const
}

export function useGetDeviceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['device-profiles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeviceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['device-profiles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeviceProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['device-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDeviceProfilesIdKey() {
  return ['device-profiles', '/device-profiles/{Id}', 'DELETE'] as const
}

export function useDeleteDeviceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDeviceProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['device-profiles'](params).delete(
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

export function getGetFuotaTasksIdKey(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return ['fuota-tasks', '/fuota-tasks/{Id}', params] as const
}

export function useGetFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFuotaTasksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fuota-tasks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFuotaTasksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['fuota-tasks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutFuotaTasksIdKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}', 'PUT'] as const
}

export function usePutFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutFuotaTasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFuotaTasksIdKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}', 'DELETE'] as const
}

export function useDeleteFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFuotaTasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchFuotaTasksIdKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}', 'PATCH'] as const
}

export function usePatchFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchFuotaTasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMulticastGroupsIdKey(
  params: Parameters<(typeof client)['multicast-groups']>[0],
) {
  return ['multicast-groups', '/multicast-groups/{Id}', params] as const
}

export function useGetMulticastGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMulticastGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['multicast-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMulticastGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMulticastGroupsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['multicast-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMulticastGroupsIdKey() {
  return ['multicast-groups', '/multicast-groups/{Id}', 'DELETE'] as const
}

export function useDeleteMulticastGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMulticastGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).delete(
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

export function getPatchMulticastGroupsIdKey() {
  return ['multicast-groups', '/multicast-groups/{Id}', 'PATCH'] as const
}

export function usePatchMulticastGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMulticastGroupsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).patch(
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

export function getGetNetworkAnalyzerConfigurationsConfigurationNameKey(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
) {
  return [
    'network-analyzer-configurations',
    '/network-analyzer-configurations/{ConfigurationName}',
    params,
  ] as const
}

export function useGetNetworkAnalyzerConfigurationsConfigurationName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworkAnalyzerConfigurationsConfigurationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['network-analyzer-configurations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNetworkAnalyzerConfigurationsConfigurationName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNetworkAnalyzerConfigurationsConfigurationNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['network-analyzer-configurations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteNetworkAnalyzerConfigurationsConfigurationNameKey() {
  return [
    'network-analyzer-configurations',
    '/network-analyzer-configurations/{ConfigurationName}',
    'DELETE',
  ] as const
}

export function useDeleteNetworkAnalyzerConfigurationsConfigurationName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteNetworkAnalyzerConfigurationsConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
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
              ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['network-analyzer-configurations'](params).delete(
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

export function getPatchNetworkAnalyzerConfigurationsConfigurationNameKey() {
  return [
    'network-analyzer-configurations',
    '/network-analyzer-configurations/{ConfigurationName}',
    'PATCH',
  ] as const
}

export function usePatchNetworkAnalyzerConfigurationsConfigurationName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchNetworkAnalyzerConfigurationsConfigurationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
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
              ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['network-analyzer-configurations'](params).patch(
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

export function getDeleteWirelessDevicesIdDataMessageIdKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/data#messageId', 'DELETE'] as const
}

export function useDeleteWirelessDevicesIdDataMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessDevicesIdDataMessageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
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
              ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params)['data#messageId'].delete(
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

export function getGetServiceProfilesIdKey(
  params: Parameters<(typeof client)['service-profiles']>[0],
) {
  return ['service-profiles', '/service-profiles/{Id}', params] as const
}

export function useGetServiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['service-profiles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['service-profiles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceProfilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-profiles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteServiceProfilesIdKey() {
  return ['service-profiles', '/service-profiles/{Id}', 'DELETE'] as const
}

export function useDeleteServiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteServiceProfilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['service-profiles'](params).delete(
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

export function getDeleteWirelessDevicesIdKey() {
  return ['wireless-devices', '/wireless-devices/{Id}', 'DELETE'] as const
}

export function useDeleteWirelessDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessDevicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).delete(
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

export function getPatchWirelessDevicesIdKey() {
  return ['wireless-devices', '/wireless-devices/{Id}', 'PATCH'] as const
}

export function usePatchWirelessDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWirelessDevicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).patch(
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

export function getGetWirelessDeviceImportTaskIdKey(
  params: Parameters<typeof client.wireless_device_import_task>[0],
) {
  return ['wireless_device_import_task', '/wireless_device_import_task/{Id}', params] as const
}

export function useGetWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDeviceImportTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless_device_import_task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDeviceImportTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless_device_import_task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWirelessDeviceImportTaskIdKey() {
  return ['wireless_device_import_task', '/wireless_device_import_task/{Id}', 'DELETE'] as const
}

export function useDeleteWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessDeviceImportTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .wireless_device_import_task(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWirelessDeviceImportTaskIdKey() {
  return ['wireless_device_import_task', '/wireless_device_import_task/{Id}', 'PATCH'] as const
}

export function usePatchWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWirelessDeviceImportTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .wireless_device_import_task(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteWirelessGatewaysIdKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}', 'DELETE'] as const
}

export function useDeleteWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).delete(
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

export function getPatchWirelessGatewaysIdKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}', 'PATCH'] as const
}

export function usePatchWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWirelessGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateways'](params).patch(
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

export function getGetWirelessGatewayTaskDefinitionsIdKey(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
) {
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions/{Id}',
    params,
  ] as const
}

export function useGetWirelessGatewayTaskDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewayTaskDefinitionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateway-task-definitions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGatewayTaskDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewayTaskDefinitionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateway-task-definitions'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWirelessGatewayTaskDefinitionsIdKey() {
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions/{Id}',
    'DELETE',
  ] as const
}

export function useDeleteWirelessGatewayTaskDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWirelessGatewayTaskDefinitionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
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
              ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-gateway-task-definitions'](params).delete(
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

export function getPatchWirelessDevicesIdentifierDeregisterKey() {
  return ['wireless-devices', '/wireless-devices/{Identifier}/deregister', 'PATCH'] as const
}

export function usePatchWirelessDevicesIdentifierDeregister<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWirelessDevicesIdentifierDeregisterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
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
              ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).deregister.patch(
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

export function getDeleteFuotaTasksIdMulticastGroupsMulticastGroupIdKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/multicast-groups/{MulticastGroupId}', 'DELETE'] as const
}

export function useDeleteFuotaTasksIdMulticastGroupsMulticastGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  params2: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFuotaTasksIdMulticastGroupsMulticastGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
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
              ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params)
          ['multicast-groups'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteFuotaTasksIdWirelessDevicesWirelessDeviceIdKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/wireless-devices/{WirelessDeviceId}', 'DELETE'] as const
}

export function useDeleteFuotaTasksIdWirelessDevicesWirelessDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  params2: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteFuotaTasksIdWirelessDevicesWirelessDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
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
              ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['fuota-tasks'](params)
          ['wireless-devices'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdKey() {
  return [
    'multicast-groups',
    '/multicast-groups/{Id}/wireless-devices/{WirelessDeviceId}',
    'DELETE',
  ] as const
}

export function useDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['multicast-groups']>['wireless-devices']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['multicast-groups']>['wireless-devices']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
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
                ReturnType<(typeof client)['multicast-groups']>['wireless-devices']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['multicast-groups']>['wireless-devices']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params)
          ['wireless-devices'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEventConfigurationsResourceTypesKey() {
  return ['event-configurations-resource-types', '/event-configurations-resource-types'] as const
}

export function useGetEventConfigurationsResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['event-configurations-resource-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventConfigurationsResourceTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['event-configurations-resource-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventConfigurationsResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['event-configurations-resource-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventConfigurationsResourceTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['event-configurations-resource-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchEventConfigurationsResourceTypesKey() {
  return [
    'event-configurations-resource-types',
    '/event-configurations-resource-types',
    'PATCH',
  ] as const
}

export function usePatchEventConfigurationsResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[0]
      options?: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEventConfigurationsResourceTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[0]
        options?: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[0]
            options?: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['event-configurations-resource-types'].patch(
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

export function getGetLogLevelsKey() {
  return ['log-levels', '/log-levels'] as const
}

export function useGetLogLevels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['log-levels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogLevelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['log-levels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogLevels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['log-levels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogLevelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['log-levels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLogLevelsKey() {
  return ['log-levels', '/log-levels', 'POST'] as const
}

export function usePostLogLevels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['log-levels']['post']>[0]
      options?: Parameters<(typeof client)['log-levels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLogLevelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['log-levels']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['log-levels']['post']>[0]
        options?: Parameters<(typeof client)['log-levels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['log-levels']['post']>[0]
            options?: Parameters<(typeof client)['log-levels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['log-levels'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLogLevelsKey() {
  return ['log-levels', '/log-levels', 'DELETE'] as const
}

export function useDeleteLogLevels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['delete']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['delete']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['log-levels']['delete']>[0]
      options?: Parameters<(typeof client)['log-levels']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLogLevelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['log-levels']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['log-levels']['delete']>[0]
        options?: Parameters<(typeof client)['log-levels']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['log-levels']['delete']>[0]
            options?: Parameters<(typeof client)['log-levels']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['log-levels'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPositionEstimateKey() {
  return ['position-estimate', '/position-estimate', 'POST'] as const
}

export function usePostPositionEstimate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-estimate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['position-estimate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['position-estimate']['post']>[0]
      options?: Parameters<(typeof client)['position-estimate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPositionEstimateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['position-estimate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['position-estimate']['post']>[0]
        options?: Parameters<(typeof client)['position-estimate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['position-estimate']['post']>[0]
            options?: Parameters<(typeof client)['position-estimate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['position-estimate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetServiceEndpointKey(
  options?: Parameters<(typeof client)['service-endpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service-endpoint', '/service-endpoint', keyArgs] as const
}

export function useGetServiceEndpoint<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-endpoint']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceEndpointKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-endpoint'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceEndpoint<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-endpoint']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetServiceEndpointKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-endpoint'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWirelessDevicesIdStatisticsKey(
  params: Parameters<(typeof client)['wireless-devices']>[0],
) {
  return ['wireless-devices', '/wireless-devices/{Id}/statistics', params] as const
}

export function useGetWirelessDevicesIdStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDevicesIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-devices'](params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDevicesIdStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDevicesIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-devices'](params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWirelessGatewaysIdFirmwareInformationKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/firmware-information', params] as const
}

export function useGetWirelessGatewaysIdFirmwareInformation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdFirmwareInformationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateways'](params)['firmware-information'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGatewaysIdFirmwareInformation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdFirmwareInformationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateways'](params)['firmware-information'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWirelessGatewaysIdStatisticsKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/statistics', params] as const
}

export function useGetWirelessGatewaysIdStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateways'](params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessGatewaysIdStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessGatewaysIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['wireless-gateways'](params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWirelessDeviceImportTaskIdKey(
  options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless_device_import_task#id', '/wireless_device_import_task#id', keyArgs] as const
}

export function useGetWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDeviceImportTaskIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless_device_import_task#id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDeviceImportTaskIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless_device_import_task#id'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetEventConfigurationsResourceTypeKey(
  options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'event-configurations#resourceType',
    '/event-configurations#resourceType',
    keyArgs,
  ] as const
}

export function useGetEventConfigurationsResourceType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventConfigurationsResourceTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['event-configurations#resourceType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEventConfigurationsResourceType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEventConfigurationsResourceTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['event-configurations#resourceType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFuotaTasksIdMulticastGroupsKey(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fuota-tasks', '/fuota-tasks/{Id}/multicast-groups', params, keyArgs] as const
}

export function useGetFuotaTasksIdMulticastGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFuotaTasksIdMulticastGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['fuota-tasks'](params)['multicast-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFuotaTasksIdMulticastGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFuotaTasksIdMulticastGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['fuota-tasks'](params)['multicast-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPositionConfigurationsKey(
  options?: Parameters<(typeof client)['position-configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['position-configurations', '/position-configurations', keyArgs] as const
}

export function useGetPositionConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['position-configurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPositionConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['position-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPositionConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['position-configurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPositionConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['position-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWirelessDevicesIdDataKey(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless-devices', '/wireless-devices/{Id}/data', params, keyArgs] as const
}

export function useGetWirelessDevicesIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDevicesIdDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-devices'](params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDevicesIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDevicesIdDataKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['wireless-devices'](params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWirelessDevicesIdDataKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/data', 'POST'] as const
}

export function usePostWirelessDevicesIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessDevicesIdDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).data.post(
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

export function getGetTagsResourceArnKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags#resourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags#resourceArn', '/tags#resourceArn', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
        options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
            options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['tags#resourceArn'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWirelessDeviceImportTasksKey(
  options?: Parameters<typeof client.wireless_device_import_tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless_device_import_tasks', '/wireless_device_import_tasks', keyArgs] as const
}

export function useGetWirelessDeviceImportTasks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wireless_device_import_tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDeviceImportTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless_device_import_tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWirelessDeviceImportTasks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.wireless_device_import_tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWirelessDeviceImportTasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.wireless_device_import_tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMulticastGroupsIdDataKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/data', 'POST'] as const
}

export function usePostMulticastGroupsIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMulticastGroupsIdDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).data.post(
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

export function getPostMulticastGroupsIdBulkKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/bulk', 'POST'] as const
}

export function usePostMulticastGroupsIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMulticastGroupsIdBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).bulk.post(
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

export function getPatchMulticastGroupsIdBulkKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/bulk', 'PATCH'] as const
}

export function usePatchMulticastGroupsIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMulticastGroupsIdBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['multicast-groups'](params).bulk.patch(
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

export function getPostWirelessSingleDeviceImportTaskKey() {
  return [
    'wireless_single_device_import_task',
    '/wireless_single_device_import_task',
    'POST',
  ] as const
}

export function usePostWirelessSingleDeviceImportTask<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wireless_single_device_import_task.post>[0]
      options?: Parameters<typeof client.wireless_single_device_import_task.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessSingleDeviceImportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wireless_single_device_import_task.post>[0]
        options?: Parameters<typeof client.wireless_single_device_import_task.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wireless_single_device_import_task.post>[0]
            options?: Parameters<typeof client.wireless_single_device_import_task.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wireless_single_device_import_task.post(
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

export function getPostWirelessDeviceImportTaskKey() {
  return ['wireless_device_import_task', '/wireless_device_import_task', 'POST'] as const
}

export function usePostWirelessDeviceImportTask<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_task.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.wireless_device_import_task.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.wireless_device_import_task.post>[0]
      options?: Parameters<typeof client.wireless_device_import_task.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessDeviceImportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.wireless_device_import_task.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.wireless_device_import_task.post>[0]
        options?: Parameters<typeof client.wireless_device_import_task.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.wireless_device_import_task.post>[0]
            options?: Parameters<typeof client.wireless_device_import_task.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.wireless_device_import_task.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWirelessDevicesIdTestKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/test', 'POST'] as const
}

export function usePostWirelessDevicesIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWirelessDevicesIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['wireless-devices'](params).test.post(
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

export function getDeleteTagsResourceArnTagKeysKey() {
  return ['tags#resourceArn&tagKeys', '/tags#resourceArn&tagKeys', 'DELETE'] as const
}

export function useDeleteTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
      options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTagsResourceArnTagKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
        options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
            options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['tags#resourceArn&tagKeys'].delete(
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
