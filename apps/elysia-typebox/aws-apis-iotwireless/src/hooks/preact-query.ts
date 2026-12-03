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

export function getPartnerAccountsQueryKey(
  options?: Parameters<(typeof client)['partner-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['partner-accounts', '/partner-accounts', keyArgs] as const
}

export function getPartnerAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['partner-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPartnerAccountsQueryKey>
  >({
    queryKey: getPartnerAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['partner-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePartnerAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartnerAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['partner-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPartnerAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePartnerAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['partner-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPartnerAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['partner-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPartnerAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPartnerAccountsMutationKey() {
  return ['partner-accounts', '/partner-accounts', 'POST'] as const
}

export function getPostPartnerAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['partner-accounts']['post']>[0]
      options?: Parameters<(typeof client)['partner-accounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartnerAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['partner-accounts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPartnerAccounts<
  TError = Exclude<Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['partner-accounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['partner-accounts']['post']>[0]
          options?: Parameters<(typeof client)['partner-accounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPartnerAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutFuotaTasksIdMulticastGroupMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/multicast-group', 'PUT'] as const
}

export function getPutFuotaTasksIdMulticastGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFuotaTasksIdMulticastGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params)['multicast-group'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutFuotaTasksIdMulticastGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['fuota-tasks']>['multicast-group']['put']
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
  const mutationDefaults = getPutFuotaTasksIdMulticastGroupMutationOptions<TError, TOnMutateResult>(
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

export function getPutFuotaTasksIdWirelessDeviceMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/wireless-device', 'PUT'] as const
}

export function getPutFuotaTasksIdWirelessDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFuotaTasksIdWirelessDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params)['wireless-device'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutFuotaTasksIdWirelessDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['fuota-tasks']>['wireless-device']['put']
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
  const mutationDefaults = getPutFuotaTasksIdWirelessDeviceMutationOptions<TError, TOnMutateResult>(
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

export function getPutMulticastGroupsIdWirelessDeviceMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/wireless-device', 'PUT'] as const
}

export function getPutMulticastGroupsIdWirelessDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMulticastGroupsIdWirelessDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params)['wireless-device'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutMulticastGroupsIdWirelessDevice<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['multicast-groups']>['wireless-device']['put']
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
  const mutationDefaults = getPutMulticastGroupsIdWirelessDeviceMutationOptions<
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

export function getPutWirelessDevicesIdThingMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/thing', 'PUT'] as const
}

export function getPutWirelessDevicesIdThingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWirelessDevicesIdThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).thing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWirelessDevicesIdThing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWirelessDevicesIdThingMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWirelessDevicesIdThingMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/thing', 'DELETE'] as const
}

export function getDeleteWirelessDevicesIdThingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessDevicesIdThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).thing.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessDevicesIdThing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['thing']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-devices']>['thing']['delete']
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
  const mutationDefaults = getDeleteWirelessDevicesIdThingMutationOptions<TError, TOnMutateResult>(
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

export function getWirelessGatewaysIdCertificateQueryKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/certificate', params] as const
}

export function getWirelessGatewaysIdCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewaysIdCertificateQueryKey>
  >({
    queryKey: getWirelessGatewaysIdCertificateQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateways'](params).certificate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGatewaysIdCertificate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessGatewaysIdCertificateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessGatewaysIdCertificate<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessGatewaysIdCertificateQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutWirelessGatewaysIdCertificateMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/certificate', 'PUT'] as const
}

export function getPutWirelessGatewaysIdCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWirelessGatewaysIdCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).certificate.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutWirelessGatewaysIdCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-gateways']>['certificate']['put']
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
  const mutationDefaults = getPutWirelessGatewaysIdCertificateMutationOptions<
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

export function getDeleteWirelessGatewaysIdCertificateMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/certificate', 'DELETE'] as const
}

export function getDeleteWirelessGatewaysIdCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessGatewaysIdCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).certificate.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessGatewaysIdCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-gateways']>['certificate']['delete']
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
  const mutationDefaults = getDeleteWirelessGatewaysIdCertificateMutationOptions<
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

export function getPutWirelessGatewaysIdThingMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/thing', 'PUT'] as const
}

export function getPutWirelessGatewaysIdThingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWirelessGatewaysIdThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).thing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWirelessGatewaysIdThing<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutWirelessGatewaysIdThingMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWirelessGatewaysIdThingMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/thing', 'DELETE'] as const
}

export function getDeleteWirelessGatewaysIdThingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessGatewaysIdThingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).thing.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessGatewaysIdThing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-gateways']>['thing']['delete']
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
  const mutationDefaults = getDeleteWirelessGatewaysIdThingMutationOptions<TError, TOnMutateResult>(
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

export function getMulticastGroupsIdSessionQueryKey(
  params: Parameters<(typeof client)['multicast-groups']>[0],
) {
  return ['multicast-groups', '/multicast-groups/{Id}/session', params] as const
}

export function getMulticastGroupsIdSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMulticastGroupsIdSessionQueryKey>
  >({
    queryKey: getMulticastGroupsIdSessionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['multicast-groups'](params).session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMulticastGroupsIdSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMulticastGroupsIdSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMulticastGroupsIdSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMulticastGroupsIdSession<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMulticastGroupsIdSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMulticastGroupsIdSessionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutMulticastGroupsIdSessionMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/session', 'PUT'] as const
}

export function getPutMulticastGroupsIdSessionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMulticastGroupsIdSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).session.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMulticastGroupsIdSession<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMulticastGroupsIdSessionMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteMulticastGroupsIdSessionMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/session', 'DELETE'] as const
}

export function getDeleteMulticastGroupsIdSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMulticastGroupsIdSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).session.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMulticastGroupsIdSession<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['session']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['multicast-groups']>['session']['delete']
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
  const mutationDefaults = getDeleteMulticastGroupsIdSessionMutationOptions<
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

export function getDestinationsQueryKey(options?: Parameters<typeof client.destinations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['destinations', '/destinations', keyArgs] as const
}

export function getDestinationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(options?: Parameters<typeof client.destinations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDestinationsQueryKey>
  >({
    queryKey: getDestinationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.destinations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestinations<
  TData = Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.destinations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestinationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDestinationsMutationKey() {
  return ['destinations', '/destinations', 'POST'] as const
}

export function getPostDestinationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.destinations.post>[0]
      options?: Parameters<typeof client.destinations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDestinations<
  TError = Exclude<Awaited<ReturnType<typeof client.destinations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.destinations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.destinations.post>[0]
          options?: Parameters<typeof client.destinations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDestinationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeviceProfilesQueryKey(
  options?: Parameters<(typeof client)['device-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['device-profiles', '/device-profiles', keyArgs] as const
}

export function getDeviceProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['device-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceProfilesQueryKey>
  >({
    queryKey: getDeviceProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['device-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['device-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeviceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeviceProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['device-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['device-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeviceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDeviceProfilesMutationKey() {
  return ['device-profiles', '/device-profiles', 'POST'] as const
}

export function getPostDeviceProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['device-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['device-profiles']['post']>[0]
      options?: Parameters<(typeof client)['device-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['device-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeviceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['device-profiles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['device-profiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['device-profiles']['post']>[0]
          options?: Parameters<(typeof client)['device-profiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeviceProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFuotaTasksQueryKey(
  options?: Parameters<(typeof client)['fuota-tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fuota-tasks', '/fuota-tasks', keyArgs] as const
}

export function getFuotaTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['fuota-tasks']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFuotaTasksQueryKey>
  >({
    queryKey: getFuotaTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fuota-tasks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuotaTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuotaTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['fuota-tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuotaTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuotaTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['fuota-tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuotaTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['fuota-tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuotaTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFuotaTasksMutationKey() {
  return ['fuota-tasks', '/fuota-tasks', 'POST'] as const
}

export function getPostFuotaTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['fuota-tasks']['post']>[0]
      options?: Parameters<(typeof client)['fuota-tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFuotaTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFuotaTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['fuota-tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['fuota-tasks']['post']>[0]
          options?: Parameters<(typeof client)['fuota-tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFuotaTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMulticastGroupsQueryKey(
  options?: Parameters<(typeof client)['multicast-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['multicast-groups', '/multicast-groups', keyArgs] as const
}

export function getMulticastGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['multicast-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMulticastGroupsQueryKey>
  >({
    queryKey: getMulticastGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['multicast-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMulticastGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMulticastGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['multicast-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMulticastGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMulticastGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multicast-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMulticastGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['multicast-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMulticastGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMulticastGroupsMutationKey() {
  return ['multicast-groups', '/multicast-groups', 'POST'] as const
}

export function getPostMulticastGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['multicast-groups']['post']>[0]
      options?: Parameters<(typeof client)['multicast-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMulticastGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMulticastGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['multicast-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['multicast-groups']['post']>[0]
          options?: Parameters<(typeof client)['multicast-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMulticastGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkAnalyzerConfigurationsQueryKey(
  options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['network-analyzer-configurations', '/network-analyzer-configurations', keyArgs] as const
}

export function getNetworkAnalyzerConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkAnalyzerConfigurationsQueryKey>
  >({
    queryKey: getNetworkAnalyzerConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-analyzer-configurations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkAnalyzerConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkAnalyzerConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkAnalyzerConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkAnalyzerConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkAnalyzerConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['network-analyzer-configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkAnalyzerConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNetworkAnalyzerConfigurationsMutationKey() {
  return ['network-analyzer-configurations', '/network-analyzer-configurations', 'POST'] as const
}

export function getPostNetworkAnalyzerConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['network-analyzer-configurations']['post']>[0]
      options?: Parameters<(typeof client)['network-analyzer-configurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetworkAnalyzerConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-analyzer-configurations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNetworkAnalyzerConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['network-analyzer-configurations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['network-analyzer-configurations']['post']>[0]
          options?: Parameters<(typeof client)['network-analyzer-configurations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNetworkAnalyzerConfigurationsMutationOptions<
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

export function getServiceProfilesQueryKey(
  options?: Parameters<(typeof client)['service-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service-profiles', '/service-profiles', keyArgs] as const
}

export function getServiceProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['service-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceProfilesQueryKey>
  >({
    queryKey: getServiceProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostServiceProfilesMutationKey() {
  return ['service-profiles', '/service-profiles', 'POST'] as const
}

export function getPostServiceProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['service-profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['service-profiles']['post']>[0]
      options?: Parameters<(typeof client)['service-profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostServiceProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['service-profiles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostServiceProfiles<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-profiles']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-profiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['service-profiles']['post']>[0]
          options?: Parameters<(typeof client)['service-profiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostServiceProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessDevicesQueryKey(
  options?: Parameters<(typeof client)['wireless-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless-devices', '/wireless-devices', keyArgs] as const
}

export function getWirelessDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['wireless-devices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDevicesQueryKey>
  >({
    queryKey: getWirelessDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-devices'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessDevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['wireless-devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWirelessDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWirelessDevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['wireless-devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWirelessDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWirelessDevicesMutationKey() {
  return ['wireless-devices', '/wireless-devices', 'POST'] as const
}

export function getPostWirelessDevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['wireless-devices']['post']>[0]
      options?: Parameters<(typeof client)['wireless-devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessDevices<
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-devices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['wireless-devices']['post']>[0]
          options?: Parameters<(typeof client)['wireless-devices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessDevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessGatewaysQueryKey(
  options?: Parameters<(typeof client)['wireless-gateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless-gateways', '/wireless-gateways', keyArgs] as const
}

export function getWirelessGatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['wireless-gateways']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewaysQueryKey>
  >({
    queryKey: getWirelessGatewaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateways'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGateways<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['wireless-gateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWirelessGatewaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWirelessGateways<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-gateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['wireless-gateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWirelessGatewaysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostWirelessGatewaysMutationKey() {
  return ['wireless-gateways', '/wireless-gateways', 'POST'] as const
}

export function getPostWirelessGatewaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['wireless-gateways']['post']>[0]
      options?: Parameters<(typeof client)['wireless-gateways']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessGateways<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-gateways']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['wireless-gateways']['post']>[0]
          options?: Parameters<(typeof client)['wireless-gateways']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessGatewaysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessGatewaysIdTasksQueryKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/tasks', params] as const
}

export function getWirelessGatewaysIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewaysIdTasksQueryKey>
  >({
    queryKey: getWirelessGatewaysIdTasksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateways'](params).tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGatewaysIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessGatewaysIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessGatewaysIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessGatewaysIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWirelessGatewaysIdTasksMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/tasks', 'POST'] as const
}

export function getPostWirelessGatewaysIdTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessGatewaysIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessGatewaysIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessGatewaysIdTasksMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWirelessGatewaysIdTasksMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}/tasks', 'DELETE'] as const
}

export function getDeleteWirelessGatewaysIdTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessGatewaysIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).tasks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessGatewaysIdTasks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-gateways']>['tasks']['delete']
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
  const mutationDefaults = getDeleteWirelessGatewaysIdTasksMutationOptions<TError, TOnMutateResult>(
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

export function getWirelessGatewayTaskDefinitionsQueryKey(
  options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions',
    keyArgs,
  ] as const
}

export function getWirelessGatewayTaskDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewayTaskDefinitionsQueryKey>
  >({
    queryKey: getWirelessGatewayTaskDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateway-task-definitions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGatewayTaskDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewayTaskDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessGatewayTaskDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessGatewayTaskDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewayTaskDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessGatewayTaskDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWirelessGatewayTaskDefinitionsMutationKey() {
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions',
    'POST',
  ] as const
}

export function getPostWirelessGatewayTaskDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[0]
      options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessGatewayTaskDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateway-task-definitions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessGatewayTaskDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless-gateway-task-definitions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[0]
          options?: Parameters<(typeof client)['wireless-gateway-task-definitions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessGatewayTaskDefinitionsMutationOptions<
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

export function getDestinationsNameQueryKey(params: Parameters<typeof client.destinations>[0]) {
  return ['destinations', '/destinations/{Name}', params] as const
}

export function getDestinationsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: Parameters<ReturnType<typeof client.destinations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDestinationsNameQueryKey>
  >({
    queryKey: getDestinationsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .destinations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDestinationsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDestinationsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDestinationsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDestinationsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.destinations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDestinationsNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDestinationsNameMutationKey() {
  return ['destinations', '/destinations/{Name}', 'DELETE'] as const
}

export function getDeleteDestinationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDestinationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDestinationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.destinations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDestinationsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchDestinationsNameMutationKey() {
  return ['destinations', '/destinations/{Name}', 'PATCH'] as const
}

export function getPatchDestinationsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.destinations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.destinations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.destinations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchDestinationsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.destinations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchDestinationsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.destinations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.destinations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.destinations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.destinations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchDestinationsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeviceProfilesIdQueryKey(
  params: Parameters<(typeof client)['device-profiles']>[0],
) {
  return ['device-profiles', '/device-profiles/{Id}', params] as const
}

export function getDeviceProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['device-profiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeviceProfilesIdQueryKey>
  >({
    queryKey: getDeviceProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['device-profiles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeviceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['device-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeviceProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeviceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeviceProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['device-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeviceProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteDeviceProfilesIdMutationKey() {
  return ['device-profiles', '/device-profiles/{Id}', 'DELETE'] as const
}

export function getDeleteDeviceProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['device-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeviceProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['device-profiles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeviceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['device-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['device-profiles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['device-profiles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeviceProfilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFuotaTasksIdQueryKey(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return ['fuota-tasks', '/fuota-tasks/{Id}', params] as const
}

export function getFuotaTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFuotaTasksIdQueryKey>
  >({
    queryKey: getFuotaTasksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fuota-tasks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuotaTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuotaTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFuotaTasksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFuotaTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuotaTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFuotaTasksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFuotaTasksIdMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}', 'PUT'] as const
}

export function getPutFuotaTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFuotaTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFuotaTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFuotaTasksIdMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}', 'DELETE'] as const
}

export function getDeleteFuotaTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFuotaTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFuotaTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFuotaTasksIdMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}', 'PATCH'] as const
}

export function getPatchFuotaTasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['fuota-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFuotaTasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFuotaTasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFuotaTasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMulticastGroupsIdQueryKey(
  params: Parameters<(typeof client)['multicast-groups']>[0],
) {
  return ['multicast-groups', '/multicast-groups/{Id}', params] as const
}

export function getMulticastGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMulticastGroupsIdQueryKey>
  >({
    queryKey: getMulticastGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['multicast-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMulticastGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMulticastGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMulticastGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMulticastGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMulticastGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMulticastGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMulticastGroupsIdMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}', 'DELETE'] as const
}

export function getDeleteMulticastGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMulticastGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMulticastGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMulticastGroupsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMulticastGroupsIdMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}', 'PATCH'] as const
}

export function getPatchMulticastGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMulticastGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMulticastGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMulticastGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNetworkAnalyzerConfigurationsConfigurationNameQueryKey(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
) {
  return [
    'network-analyzer-configurations',
    '/network-analyzer-configurations/{ConfigurationName}',
    params,
  ] as const
}

export function getNetworkAnalyzerConfigurationsConfigurationNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNetworkAnalyzerConfigurationsConfigurationNameQueryKey>
  >({
    queryKey: getNetworkAnalyzerConfigurationsConfigurationNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['network-analyzer-configurations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNetworkAnalyzerConfigurationsConfigurationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkAnalyzerConfigurationsConfigurationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNetworkAnalyzerConfigurationsConfigurationNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNetworkAnalyzerConfigurationsConfigurationName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNetworkAnalyzerConfigurationsConfigurationNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNetworkAnalyzerConfigurationsConfigurationNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteNetworkAnalyzerConfigurationsConfigurationNameMutationKey() {
  return [
    'network-analyzer-configurations',
    '/network-analyzer-configurations/{ConfigurationName}',
    'DELETE',
  ] as const
}

export function getDeleteNetworkAnalyzerConfigurationsConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-analyzer-configurations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNetworkAnalyzerConfigurationsConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-analyzer-configurations'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNetworkAnalyzerConfigurationsConfigurationName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['network-analyzer-configurations']>['delete']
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
  const mutationDefaults = getDeleteNetworkAnalyzerConfigurationsConfigurationNameMutationOptions<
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

export function getPatchNetworkAnalyzerConfigurationsConfigurationNameMutationKey() {
  return [
    'network-analyzer-configurations',
    '/network-analyzer-configurations/{ConfigurationName}',
    'PATCH',
  ] as const
}

export function getPatchNetworkAnalyzerConfigurationsConfigurationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['network-analyzer-configurations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchNetworkAnalyzerConfigurationsConfigurationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['network-analyzer-configurations'](params).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchNetworkAnalyzerConfigurationsConfigurationName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['network-analyzer-configurations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['network-analyzer-configurations']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['network-analyzer-configurations']>['patch']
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
  const mutationDefaults = getPatchNetworkAnalyzerConfigurationsConfigurationNameMutationOptions<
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

export function getDeleteWirelessDevicesIdDataMessageIdMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/data#messageId', 'DELETE'] as const
}

export function getDeleteWirelessDevicesIdDataMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessDevicesIdDataMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params)['data#messageId'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessDevicesIdDataMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client)['wireless-devices']>['data#messageId']['delete']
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
  const mutationDefaults = getDeleteWirelessDevicesIdDataMessageIdMutationOptions<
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

export function getServiceProfilesIdQueryKey(
  params: Parameters<(typeof client)['service-profiles']>[0],
) {
  return ['service-profiles', '/service-profiles/{Id}', params] as const
}

export function getServiceProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: Parameters<ReturnType<(typeof client)['service-profiles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceProfilesIdQueryKey>
  >({
    queryKey: getServiceProfilesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-profiles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['service-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['service-profiles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteServiceProfilesIdMutationKey() {
  return ['service-profiles', '/service-profiles/{Id}', 'DELETE'] as const
}

export function getDeleteServiceProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['service-profiles']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteServiceProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['service-profiles'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteServiceProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['service-profiles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['service-profiles']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['service-profiles']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteServiceProfilesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteWirelessDevicesIdMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}', 'DELETE'] as const
}

export function getDeleteWirelessDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWirelessDevicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWirelessDevicesIdMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}', 'PATCH'] as const
}

export function getPatchWirelessDevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWirelessDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWirelessDevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWirelessDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessDeviceImportTaskIdQueryKey(
  params: Parameters<typeof client.wireless_device_import_task>[0],
) {
  return ['wireless_device_import_task', '/wireless_device_import_task/{Id}', params] as const
}

export function getWirelessDeviceImportTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDeviceImportTaskIdQueryKey>
  >({
    queryKey: getWirelessDeviceImportTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .wireless_device_import_task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessDeviceImportTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDeviceImportTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessDeviceImportTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessDeviceImportTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDeviceImportTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessDeviceImportTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWirelessDeviceImportTaskIdMutationKey() {
  return ['wireless_device_import_task', '/wireless_device_import_task/{Id}', 'DELETE'] as const
}

export function getDeleteWirelessDeviceImportTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wireless_device_import_task>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessDeviceImportTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wireless_device_import_task(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWirelessDeviceImportTaskIdMutationOptions<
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

export function getPatchWirelessDeviceImportTaskIdMutationKey() {
  return ['wireless_device_import_task', '/wireless_device_import_task/{Id}', 'PATCH'] as const
}

export function getPatchWirelessDeviceImportTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.wireless_device_import_task>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWirelessDeviceImportTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wireless_device_import_task(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWirelessDeviceImportTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.wireless_device_import_task>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.wireless_device_import_task>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.wireless_device_import_task>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWirelessDeviceImportTaskIdMutationOptions<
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

export function getDeleteWirelessGatewaysIdMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}', 'DELETE'] as const
}

export function getDeleteWirelessGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteWirelessGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchWirelessGatewaysIdMutationKey() {
  return ['wireless-gateways', '/wireless-gateways/{Id}', 'PATCH'] as const
}

export function getPatchWirelessGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWirelessGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateways'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchWirelessGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchWirelessGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getWirelessGatewayTaskDefinitionsIdQueryKey(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
) {
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions/{Id}',
    params,
  ] as const
}

export function getWirelessGatewayTaskDefinitionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewayTaskDefinitionsIdQueryKey>
  >({
    queryKey: getWirelessGatewayTaskDefinitionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateway-task-definitions'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGatewayTaskDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewayTaskDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessGatewayTaskDefinitionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessGatewayTaskDefinitionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewayTaskDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessGatewayTaskDefinitionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteWirelessGatewayTaskDefinitionsIdMutationKey() {
  return [
    'wireless-gateway-task-definitions',
    '/wireless-gateway-task-definitions/{Id}',
    'DELETE',
  ] as const
}

export function getDeleteWirelessGatewayTaskDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWirelessGatewayTaskDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-gateway-task-definitions'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWirelessGatewayTaskDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-gateway-task-definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-gateway-task-definitions']>['delete']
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
  const mutationDefaults = getDeleteWirelessGatewayTaskDefinitionsIdMutationOptions<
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

export function getPatchWirelessDevicesIdentifierDeregisterMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Identifier}/deregister', 'PATCH'] as const
}

export function getPatchWirelessDevicesIdentifierDeregisterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWirelessDevicesIdentifierDeregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).deregister.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchWirelessDevicesIdentifierDeregister<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['wireless-devices']>['deregister']['patch']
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
  const mutationDefaults = getPatchWirelessDevicesIdentifierDeregisterMutationOptions<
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

export function getDeleteFuotaTasksIdMulticastGroupsMulticastGroupIdMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/multicast-groups/{MulticastGroupId}', 'DELETE'] as const
}

export function getDeleteFuotaTasksIdMulticastGroupsMulticastGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  params2: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFuotaTasksIdMulticastGroupsMulticastGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params)
        ['multicast-groups'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  params2: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']>['delete']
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
  const mutationDefaults = getDeleteFuotaTasksIdMulticastGroupsMulticastGroupIdMutationOptions<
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

export function getDeleteFuotaTasksIdWirelessDevicesWirelessDeviceIdMutationKey() {
  return ['fuota-tasks', '/fuota-tasks/{Id}/wireless-devices/{WirelessDeviceId}', 'DELETE'] as const
}

export function getDeleteFuotaTasksIdWirelessDevicesWirelessDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  params2: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFuotaTasksIdWirelessDevicesWirelessDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['fuota-tasks'](params)
        ['wireless-devices'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  params2: Parameters<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['wireless-devices']>['delete']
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
  const mutationDefaults = getDeleteFuotaTasksIdWirelessDevicesWirelessDeviceIdMutationOptions<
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

export function getDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdMutationKey() {
  return [
    'multicast-groups',
    '/multicast-groups/{Id}/wireless-devices/{WirelessDeviceId}',
    'DELETE',
  ] as const
}

export function getDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params)
        ['wireless-devices'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['multicast-groups']>['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMulticastGroupsIdWirelessDevicesWirelessDeviceIdMutationOptions<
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

export function getEventConfigurationsResourceTypesQueryKey() {
  return ['event-configurations-resource-types', '/event-configurations-resource-types'] as const
}

export function getEventConfigurationsResourceTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['event-configurations-resource-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventConfigurationsResourceTypesQueryKey>
  >({
    queryKey: getEventConfigurationsResourceTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['event-configurations-resource-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventConfigurationsResourceTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventConfigurationsResourceTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['event-configurations-resource-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEventConfigurationsResourceTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventConfigurationsResourceTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventConfigurationsResourceTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['event-configurations-resource-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEventConfigurationsResourceTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchEventConfigurationsResourceTypesMutationKey() {
  return [
    'event-configurations-resource-types',
    '/event-configurations-resource-types',
    'PATCH',
  ] as const
}

export function getPatchEventConfigurationsResourceTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[0]
      options?: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventConfigurationsResourceTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['event-configurations-resource-types'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventConfigurationsResourceTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations-resource-types']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[0]
          options?: Parameters<(typeof client)['event-configurations-resource-types']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventConfigurationsResourceTypesMutationOptions<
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

export function getLogLevelsQueryKey() {
  return ['log-levels', '/log-levels'] as const
}

export function getLogLevelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['log-levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['log-levels']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLogLevelsQueryKey>
  >({
    queryKey: getLogLevelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['log-levels'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLogLevels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['log-levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['log-levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLogLevelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLogLevels<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['log-levels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['log-levels']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLogLevelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['log-levels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLogLevelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLogLevelsMutationKey() {
  return ['log-levels', '/log-levels', 'POST'] as const
}

export function getPostLogLevelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['log-levels']['post']>[0]
      options?: Parameters<(typeof client)['log-levels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogLevelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['log-levels'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogLevels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['log-levels']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['log-levels']['post']>[0]
          options?: Parameters<(typeof client)['log-levels']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLogLevelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLogLevelsMutationKey() {
  return ['log-levels', '/log-levels', 'DELETE'] as const
}

export function getDeleteLogLevelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['log-levels']['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['log-levels']['delete']>[0]
      options?: Parameters<(typeof client)['log-levels']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLogLevelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['log-levels'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLogLevels<
  TError = Exclude<Awaited<ReturnType<(typeof client)['log-levels']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['log-levels']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['log-levels']['delete']>[0]
          options?: Parameters<(typeof client)['log-levels']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLogLevelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPositionEstimateMutationKey() {
  return ['position-estimate', '/position-estimate', 'POST'] as const
}

export function getPostPositionEstimateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-estimate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['position-estimate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['position-estimate']['post']>[0]
      options?: Parameters<(typeof client)['position-estimate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPositionEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['position-estimate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPositionEstimate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-estimate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['position-estimate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['position-estimate']['post']>[0]
          options?: Parameters<(typeof client)['position-estimate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPositionEstimateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServiceEndpointQueryKey(
  options?: Parameters<(typeof client)['service-endpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['service-endpoint', '/service-endpoint', keyArgs] as const
}

export function getServiceEndpointQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['service-endpoint']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServiceEndpointQueryKey>
  >({
    queryKey: getServiceEndpointQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-endpoint'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-endpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceEndpoint<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-endpoint']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceEndpointQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-endpoint']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceEndpointQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWirelessDevicesIdStatisticsQueryKey(
  params: Parameters<(typeof client)['wireless-devices']>[0],
) {
  return ['wireless-devices', '/wireless-devices/{Id}/statistics', params] as const
}

export function getWirelessDevicesIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDevicesIdStatisticsQueryKey>
  >({
    queryKey: getWirelessDevicesIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-devices'](params).statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessDevicesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDevicesIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessDevicesIdStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessDevicesIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDevicesIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessDevicesIdStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWirelessGatewaysIdFirmwareInformationQueryKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/firmware-information', params] as const
}

export function getWirelessGatewaysIdFirmwareInformationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewaysIdFirmwareInformationQueryKey>
  >({
    queryKey: getWirelessGatewaysIdFirmwareInformationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateways'](params)['firmware-information'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGatewaysIdFirmwareInformation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdFirmwareInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessGatewaysIdFirmwareInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessGatewaysIdFirmwareInformation<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdFirmwareInformationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['wireless-gateways']>['firmware-information']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessGatewaysIdFirmwareInformationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWirelessGatewaysIdStatisticsQueryKey(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
) {
  return ['wireless-gateways', '/wireless-gateways/{Id}/statistics', params] as const
}

export function getWirelessGatewaysIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessGatewaysIdStatisticsQueryKey>
  >({
    queryKey: getWirelessGatewaysIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-gateways'](params).statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessGatewaysIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessGatewaysIdStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessGatewaysIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessGatewaysIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-gateways']>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessGatewaysIdStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWirelessDeviceImportTaskIdQueryKey(
  options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless_device_import_task#id', '/wireless_device_import_task#id', keyArgs] as const
}

export function getWirelessDeviceImportTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDeviceImportTaskIdQueryKey>
  >({
    queryKey: getWirelessDeviceImportTaskIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless_device_import_task#id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessDeviceImportTaskId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDeviceImportTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWirelessDeviceImportTaskIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWirelessDeviceImportTaskId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['wireless_device_import_task#id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDeviceImportTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['wireless_device_import_task#id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWirelessDeviceImportTaskIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventConfigurationsResourceTypeQueryKey(
  options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'event-configurations#resourceType',
    '/event-configurations#resourceType',
    keyArgs,
  ] as const
}

export function getEventConfigurationsResourceTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventConfigurationsResourceTypeQueryKey>
  >({
    queryKey: getEventConfigurationsResourceTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['event-configurations#resourceType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEventConfigurationsResourceType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventConfigurationsResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getEventConfigurationsResourceTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEventConfigurationsResourceType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['event-configurations#resourceType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventConfigurationsResourceTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['event-configurations#resourceType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getEventConfigurationsResourceTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFuotaTasksIdMulticastGroupsQueryKey(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['fuota-tasks', '/fuota-tasks/{Id}/multicast-groups', params, keyArgs] as const
}

export function getFuotaTasksIdMulticastGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFuotaTasksIdMulticastGroupsQueryKey>
  >({
    queryKey: getFuotaTasksIdMulticastGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['fuota-tasks'](params)['multicast-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFuotaTasksIdMulticastGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuotaTasksIdMulticastGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFuotaTasksIdMulticastGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFuotaTasksIdMulticastGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['fuota-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFuotaTasksIdMulticastGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['fuota-tasks']>['multicast-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFuotaTasksIdMulticastGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPositionConfigurationsQueryKey(
  options?: Parameters<(typeof client)['position-configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['position-configurations', '/position-configurations', keyArgs] as const
}

export function getPositionConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['position-configurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPositionConfigurationsQueryKey>
  >({
    queryKey: getPositionConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['position-configurations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePositionConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPositionConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['position-configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPositionConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePositionConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['position-configurations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['position-configurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPositionConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['position-configurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPositionConfigurationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getWirelessDevicesIdDataQueryKey(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless-devices', '/wireless-devices/{Id}/data', params, keyArgs] as const
}

export function getWirelessDevicesIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDevicesIdDataQueryKey>
  >({
    queryKey: getWirelessDevicesIdDataQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wireless-devices'](params).data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessDevicesIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDevicesIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getWirelessDevicesIdDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseWirelessDevicesIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDevicesIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getWirelessDevicesIdDataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostWirelessDevicesIdDataMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/data', 'POST'] as const
}

export function getPostWirelessDevicesIdDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessDevicesIdDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessDevicesIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['data']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['data']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessDevicesIdDataMutationOptions<TError, TOnMutateResult>(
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

export function getTagsResourceArnQueryKey(
  options: Parameters<(typeof client)['tags#resourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tags#resourceArn', '/tags#resourceArn', keyArgs] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags#resourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['tags#resourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags#resourceArn', '/tags#resourceArn', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['tags#resourceArn']['post']>[0]
          options: Parameters<(typeof client)['tags#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWirelessDeviceImportTasksQueryKey(
  options?: Parameters<typeof client.wireless_device_import_tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wireless_device_import_tasks', '/wireless_device_import_tasks', keyArgs] as const
}

export function getWirelessDeviceImportTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.wireless_device_import_tasks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWirelessDeviceImportTasksQueryKey>
  >({
    queryKey: getWirelessDeviceImportTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.wireless_device_import_tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWirelessDeviceImportTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDeviceImportTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wireless_device_import_tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWirelessDeviceImportTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWirelessDeviceImportTasks<
  TData = Extract<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.wireless_device_import_tasks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWirelessDeviceImportTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.wireless_device_import_tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWirelessDeviceImportTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMulticastGroupsIdDataMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/data', 'POST'] as const
}

export function getPostMulticastGroupsIdDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMulticastGroupsIdDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMulticastGroupsIdData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['data']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['data']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMulticastGroupsIdDataMutationOptions<TError, TOnMutateResult>(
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

export function getPostMulticastGroupsIdBulkMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/bulk', 'POST'] as const
}

export function getPostMulticastGroupsIdBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMulticastGroupsIdBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMulticastGroupsIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMulticastGroupsIdBulkMutationOptions<TError, TOnMutateResult>(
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

export function getPatchMulticastGroupsIdBulkMutationKey() {
  return ['multicast-groups', '/multicast-groups/{Id}/bulk', 'PATCH'] as const
}

export function getPatchMulticastGroupsIdBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['multicast-groups']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMulticastGroupsIdBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['multicast-groups'](params).bulk.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMulticastGroupsIdBulk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['multicast-groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['multicast-groups']>['bulk']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMulticastGroupsIdBulkMutationOptions<TError, TOnMutateResult>(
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

export function getPostWirelessSingleDeviceImportTaskMutationKey() {
  return [
    'wireless_single_device_import_task',
    '/wireless_single_device_import_task',
    'POST',
  ] as const
}

export function getPostWirelessSingleDeviceImportTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wireless_single_device_import_task.post>[0]
      options?: Parameters<typeof client.wireless_single_device_import_task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessSingleDeviceImportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wireless_single_device_import_task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessSingleDeviceImportTask<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.wireless_single_device_import_task.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.wireless_single_device_import_task.post>[0]
          options?: Parameters<typeof client.wireless_single_device_import_task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessSingleDeviceImportTaskMutationOptions<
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

export function getPostWirelessDeviceImportTaskMutationKey() {
  return ['wireless_device_import_task', '/wireless_device_import_task', 'POST'] as const
}

export function getPostWirelessDeviceImportTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_task.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.wireless_device_import_task.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.wireless_device_import_task.post>[0]
      options?: Parameters<typeof client.wireless_device_import_task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessDeviceImportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.wireless_device_import_task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessDeviceImportTask<
  TError = Exclude<
    Awaited<ReturnType<typeof client.wireless_device_import_task.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.wireless_device_import_task.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.wireless_device_import_task.post>[0]
          options?: Parameters<typeof client.wireless_device_import_task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessDeviceImportTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWirelessDevicesIdTestMutationKey() {
  return ['wireless-devices', '/wireless-devices/{Id}/test', 'POST'] as const
}

export function getPostWirelessDevicesIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['wireless-devices']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWirelessDevicesIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['wireless-devices'](params).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWirelessDevicesIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['wireless-devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['wireless-devices']>['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['wireless-devices']>['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWirelessDevicesIdTestMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteTagsResourceArnTagKeysMutationKey() {
  return ['tags#resourceArn&tagKeys', '/tags#resourceArn&tagKeys', 'DELETE'] as const
}

export function getDeleteTagsResourceArnTagKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
      options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTagsResourceArnTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tags#resourceArn&tagKeys'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tags#resourceArn&tagKeys']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[0]
          options: Parameters<(typeof client)['tags#resourceArn&tagKeys']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTagsResourceArnTagKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
