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

export function getHardwareKey() {
  return ['hardware'] as const
}

export function getPostHardwareActionsDeviceIdCollectNowMutationKey() {
  return ['hardware', '/hardware/actions/{deviceId}/collect-now', 'POST'] as const
}

export function getPostHardwareActionsDeviceIdCollectNowMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['collect-now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['collect-now']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hardware.actions>['collect-now']['post']>[0]
      options: Parameters<ReturnType<typeof client.hardware.actions>['collect-now']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareActionsDeviceIdCollectNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hardware
        .actions(toValue(params))
        ['collect-now'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareActionsDeviceIdCollectNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['collect-now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['collect-now']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hardware.actions>['collect-now']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.hardware.actions>['collect-now']['post']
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
  const mutationDefaults = getPostHardwareActionsDeviceIdCollectNowMutationOptions<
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

export function getPostHardwareActionsDeviceIdRediscoverMutationKey() {
  return ['hardware', '/hardware/actions/{deviceId}/rediscover', 'POST'] as const
}

export function getPostHardwareActionsDeviceIdRediscoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['rediscover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['rediscover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hardware.actions>['rediscover']['post']>[0]
      options?: Parameters<ReturnType<typeof client.hardware.actions>['rediscover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareActionsDeviceIdRediscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hardware
        .actions(toValue(params))
        .rediscover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareActionsDeviceIdRediscover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['rediscover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['rediscover']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hardware.actions>['rediscover']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.hardware.actions>['rediscover']['post']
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
  const mutationDefaults = getPostHardwareActionsDeviceIdRediscoverMutationOptions<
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

export function getPostHardwareActionsDeviceIdReinitializeMutationKey() {
  return ['hardware', '/hardware/actions/{deviceId}/reinitialize', 'POST'] as const
}

export function getPostHardwareActionsDeviceIdReinitializeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>[0]
      options?: Parameters<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareActionsDeviceIdReinitializeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hardware
        .actions(toValue(params))
        .reinitialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareActionsDeviceIdReinitialize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.hardware.actions>['reinitialize']['post']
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
  const mutationDefaults = getPostHardwareActionsDeviceIdReinitializeMutationOptions<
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

export function getPostHardwareActionsDeviceIdRemoveMutationKey() {
  return ['hardware', '/hardware/actions/{deviceId}/remove', 'POST'] as const
}

export function getPostHardwareActionsDeviceIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hardware.actions>['remove']['post']>[0]
      options: Parameters<ReturnType<typeof client.hardware.actions>['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareActionsDeviceIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hardware
        .actions(toValue(params))
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareActionsDeviceIdRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['remove']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hardware.actions>['remove']['post']>[0]
            options: Parameters<ReturnType<typeof client.hardware.actions>['remove']['post']>[1]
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
  const mutationDefaults = getPostHardwareActionsDeviceIdRemoveMutationOptions<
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

export function getPostHardwareActionsDeviceIdResetErrorCountMutationKey() {
  return ['hardware', '/hardware/actions/{deviceId}/reset-error-count', 'POST'] as const
}

export function getPostHardwareActionsDeviceIdResetErrorCountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.actions>['reset-error-count']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['reset-error-count']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hardware.actions>['reset-error-count']['post']>[0]
      options: Parameters<
        ReturnType<typeof client.hardware.actions>['reset-error-count']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareActionsDeviceIdResetErrorCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hardware
        .actions(toValue(params))
        ['reset-error-count'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareActionsDeviceIdResetErrorCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.actions>['reset-error-count']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.actions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.hardware.actions>['reset-error-count']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.hardware.actions>['reset-error-count']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.hardware.actions>['reset-error-count']['post']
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
  const mutationDefaults = getPostHardwareActionsDeviceIdResetErrorCountMutationOptions<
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

export function getHardwareApplicationsQueryKey(
  options?: Parameters<typeof client.hardware.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/applications', keyArgs] as const
}

export function getHardwareApplicationsQueryOptions(
  options?: Parameters<typeof client.hardware.applications.get>[0],
) {
  return {
    queryKey: getHardwareApplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.hardware.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.applications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.hardware.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.hardware.applications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareApplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.applications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareApplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.applications.get({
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

export function getHardwareApplicationsApplicationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.applications>[0]>,
) {
  return ['hardware', '/hardware/applications/{applicationId}', toValue(params)] as const
}

export function getHardwareApplicationsApplicationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.applications>[0]>,
  options?: Parameters<ReturnType<typeof client.hardware.applications>['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareApplicationsApplicationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .applications(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareApplicationsApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.applications>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareApplicationsApplicationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.applications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareApplicationsApplicationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .applications(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHardwareDeviceMonitorsDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.hardware)['device-monitors']>[0]>,
) {
  return ['hardware', '/hardware/device-monitors/{deviceId}', toValue(params)] as const
}

export function getHardwareDeviceMonitorsDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.hardware)['device-monitors']>[0]>,
  options?: Parameters<ReturnType<(typeof client.hardware)['device-monitors']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareDeviceMonitorsDeviceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware['device-monitors'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDeviceMonitorsDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.hardware)['device-monitors']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareDeviceMonitorsDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.hardware)['device-monitors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareDeviceMonitorsDeviceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware['device-monitors'](toValue(params)).get({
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

export function getHardwareDevicesQueryKey(
  options?: Parameters<typeof client.hardware.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/devices', keyArgs] as const
}

export function getHardwareDevicesQueryOptions(
  options?: Parameters<typeof client.hardware.devices.get>[0],
) {
  return {
    queryKey: getHardwareDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDevices<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
          ReturnType<typeof getHardwareDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.devices.get({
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

export function getHardwareDevicesSummaryQueryKey() {
  return ['hardware', '/hardware/devices-summary'] as const
}

export function getHardwareDevicesSummaryQueryOptions(
  options?: Parameters<(typeof client.hardware)['devices-summary']['get']>[0],
) {
  return {
    queryKey: getHardwareDevicesSummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware['devices-summary'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDevicesSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareDevicesSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.hardware)['devices-summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareDevicesSummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware['devices-summary'].get({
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

export function getHardwareDevicesDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
) {
  return ['hardware', '/hardware/devices/{deviceId}', toValue(params)] as const
}

export function getHardwareDevicesDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.hardware.devices>['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareDevicesDeviceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .devices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDevicesDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareDevicesDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareDevicesDeviceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .devices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHardwareDevicesDeviceIdAgentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
) {
  return ['hardware', '/hardware/devices/{deviceId}/agent', toValue(params)] as const
}

export function getHardwareDevicesDeviceIdAgentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.hardware.devices>['agent']['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareDevicesDeviceIdAgentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .devices(toValue(params))
        .agent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDevicesDeviceIdAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareDevicesDeviceIdAgentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.devices>['agent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareDevicesDeviceIdAgentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .devices(toValue(params))
          .agent.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHardwareDevicesDeviceIdAgentDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
) {
  return ['hardware', '/hardware/devices/{deviceId}/agent-devices', toValue(params)] as const
}

export function getHardwareDevicesDeviceIdAgentDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options?: Parameters<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareDevicesDeviceIdAgentDevicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .devices(toValue(params))
        ['agent-devices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDevicesDeviceIdAgentDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareDevicesDeviceIdAgentDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareDevicesDeviceIdAgentDevicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .devices(toValue(params))
          ['agent-devices'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHardwareDevicesDeviceIdParameterHistoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options: Parameters<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'hardware',
    '/hardware/devices/{deviceId}/parameter-history',
    toValue(params),
    keyArgs,
  ] as const
}

export function getHardwareDevicesDeviceIdParameterHistoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options: Parameters<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareDevicesDeviceIdParameterHistoryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .devices(toValue(params))
        ['parameter-history'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareDevicesDeviceIdParameterHistory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.devices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareDevicesDeviceIdParameterHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getHardwareDevicesDeviceIdParameterHistoryQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .devices(toValue(params))
          ['parameter-history'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHardwareEnergyUsageDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.hardware)['energy-usage']>[0]>,
  options?: Parameters<ReturnType<(typeof client.hardware)['energy-usage']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/energy-usage/{deviceId}', toValue(params), keyArgs] as const
}

export function getHardwareEnergyUsageDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.hardware)['energy-usage']>[0]>,
  options?: Parameters<ReturnType<(typeof client.hardware)['energy-usage']>['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareEnergyUsageDeviceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware['energy-usage'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareEnergyUsageDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.hardware)['energy-usage']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareEnergyUsageDeviceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.hardware)['energy-usage']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareEnergyUsageDeviceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware['energy-usage'](toValue(params)).get({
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

export function getHardwareGroupsQueryKey(
  options?: Parameters<typeof client.hardware.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/groups', keyArgs] as const
}

export function getHardwareGroupsQueryOptions(
  options?: Parameters<typeof client.hardware.groups.get>[0],
) {
  return {
    queryKey: getHardwareGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareGroups<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
          ReturnType<typeof getHardwareGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.groups.get({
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

export function getHardwareGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.groups>[0]>,
) {
  return ['hardware', '/hardware/groups/{groupId}', toValue(params)] as const
}

export function getHardwareGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.hardware.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutHardwareGroupsGroupIdMutationKey() {
  return ['hardware', '/hardware/groups/{groupId}', 'PUT'] as const
}

export function getPutHardwareGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hardware.groups>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.hardware.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.hardware.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutHardwareGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hardware.groups(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutHardwareGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.hardware.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.hardware.groups>['put']>[1]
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
  const mutationDefaults = getPutHardwareGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getHardwareHeatingMarginDevicesQueryKey(
  options?: Parameters<(typeof client.hardware)['heating-margin-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/heating-margin-devices', keyArgs] as const
}

export function getHardwareHeatingMarginDevicesQueryOptions(
  options?: Parameters<(typeof client.hardware)['heating-margin-devices']['get']>[0],
) {
  return {
    queryKey: getHardwareHeatingMarginDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware['heating-margin-devices'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareHeatingMarginDevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareHeatingMarginDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.hardware)['heating-margin-devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareHeatingMarginDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware['heating-margin-devices'].get({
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

export function getHardwareHistoryQueryKey(
  options?: Parameters<typeof client.hardware.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/history', keyArgs] as const
}

export function getHardwareHistoryQueryOptions(
  options?: Parameters<typeof client.hardware.history.get>[0],
) {
  return {
    queryKey: getHardwareHistoryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareHistory<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.history.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
          ReturnType<typeof getHardwareHistoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareHistoryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.history.get({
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

export function getHardwareSearchDevicesQueryKey(
  options: Parameters<(typeof client.hardware)['search-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/search-devices', keyArgs] as const
}

export function getHardwareSearchDevicesQueryOptions(
  options: Parameters<(typeof client.hardware)['search-devices']['get']>[0],
) {
  return {
    queryKey: getHardwareSearchDevicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware['search-devices'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareSearchDevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareSearchDevicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.hardware)['search-devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareSearchDevicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware['search-devices'].get({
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

export function getHardwareServicesQueryKey(
  options?: Parameters<typeof client.hardware.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/services', keyArgs] as const
}

export function getHardwareServicesQueryOptions(
  options?: Parameters<typeof client.hardware.services.get>[0],
) {
  return {
    queryKey: getHardwareServicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.hardware.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.services.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.hardware.services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.hardware.services.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareServicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.services.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHardwareServicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware.services.get({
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

export function getHardwareServicesServiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.services>[0]>,
) {
  return ['hardware', '/hardware/services/{serviceId}', toValue(params)] as const
}

export function getHardwareServicesServiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.services>[0]>,
  options?: Parameters<ReturnType<typeof client.hardware.services>['get']>[0],
) {
  return {
    queryKey: computed(() => getHardwareServicesServiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.hardware
        .services(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHardwareServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hardware.services>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHardwareServicesServiceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.services>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHardwareServicesServiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.hardware
          .services(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
