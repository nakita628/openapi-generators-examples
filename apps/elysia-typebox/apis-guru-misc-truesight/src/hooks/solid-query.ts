import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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
>(params: Parameters<typeof client.hardware.actions>[0]) {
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
        .actions(params)
        ['collect-now'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHardwareActionsDeviceIdCollectNow<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['collect-now']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hardware.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHardwareActionsDeviceIdCollectNowMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hardware.actions>[0]) {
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
      const { data, error } = await client.hardware.actions(params).rediscover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHardwareActionsDeviceIdRediscover<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['rediscover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hardware.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHardwareActionsDeviceIdRediscoverMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hardware.actions>[0]) {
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
      const { data, error } = await client.hardware.actions(params).reinitialize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHardwareActionsDeviceIdReinitialize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.actions>['reinitialize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hardware.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHardwareActionsDeviceIdReinitializeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hardware.actions>[0]) {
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
      const { data, error } = await client.hardware.actions(params).remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHardwareActionsDeviceIdRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.actions>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hardware.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHardwareActionsDeviceIdRemoveMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hardware.actions>[0]) {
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
        .actions(params)
        ['reset-error-count'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHardwareActionsDeviceIdResetErrorCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.hardware.actions>['reset-error-count']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hardware.actions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHardwareActionsDeviceIdResetErrorCountMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHardwareApplicationsQueryKey(
  options?: Parameters<typeof client.hardware.applications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/applications', keyArgs] as const
}

export function getHardwareApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.hardware.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.applications.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.applications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.applications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareApplicationsQueryKey>
  >({
    queryKey: getHardwareApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.applications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.hardware.applications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.applications.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.hardware.applications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareApplicationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.applications.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareApplicationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareApplicationsApplicationIdQueryKey(
  params: Parameters<typeof client.hardware.applications>[0],
) {
  return ['hardware', '/hardware/applications/{applicationId}', params] as const
}

export function getHardwareApplicationsApplicationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hardware.applications>[0],
  options?: Parameters<ReturnType<typeof client.hardware.applications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareApplicationsApplicationIdQueryKey>
  >({
    queryKey: getHardwareApplicationsApplicationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .applications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareApplicationsApplicationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hardware.applications>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.applications>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareApplicationsApplicationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.applications>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareApplicationsApplicationIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareDeviceMonitorsDeviceIdQueryKey(
  params: Parameters<(typeof client.hardware)['device-monitors']>[0],
) {
  return ['hardware', '/hardware/device-monitors/{deviceId}', params] as const
}

export function getHardwareDeviceMonitorsDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hardware)['device-monitors']>[0],
  options?: Parameters<ReturnType<(typeof client.hardware)['device-monitors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDeviceMonitorsDeviceIdQueryKey>
  >({
    queryKey: getHardwareDeviceMonitorsDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware['device-monitors'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDeviceMonitorsDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.hardware)['device-monitors']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hardware)['device-monitors']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDeviceMonitorsDeviceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.hardware)['device-monitors']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareDeviceMonitorsDeviceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareDevicesQueryKey(
  options?: Parameters<typeof client.hardware.devices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/devices', keyArgs] as const
}

export function getHardwareDevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDevicesQueryKey>
  >({
    queryKey: getHardwareDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDevices<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.devices.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.devices.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.devices.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareDevicesSummaryQueryKey() {
  return ['hardware', '/hardware/devices-summary'] as const
}

export function getHardwareDevicesSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.hardware)['devices-summary']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDevicesSummaryQueryKey>
  >({
    queryKey: getHardwareDevicesSummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware['devices-summary'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDevicesSummary<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['devices-summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDevicesSummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.hardware)['devices-summary']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareDevicesSummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareDevicesDeviceIdQueryKey(
  params: Parameters<typeof client.hardware.devices>[0],
) {
  return ['hardware', '/hardware/devices/{deviceId}', params] as const
}

export function getHardwareDevicesDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hardware.devices>[0],
  options?: Parameters<ReturnType<typeof client.hardware.devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDevicesDeviceIdQueryKey>
  >({
    queryKey: getHardwareDevicesDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDevicesDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hardware.devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDevicesDeviceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.devices>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareDevicesDeviceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareDevicesDeviceIdAgentQueryKey(
  params: Parameters<typeof client.hardware.devices>[0],
) {
  return ['hardware', '/hardware/devices/{deviceId}/agent', params] as const
}

export function getHardwareDevicesDeviceIdAgentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hardware.devices>[0],
  options?: Parameters<ReturnType<typeof client.hardware.devices>['agent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDevicesDeviceIdAgentQueryKey>
  >({
    queryKey: getHardwareDevicesDeviceIdAgentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .devices(params)
        .agent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDevicesDeviceIdAgent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hardware.devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDevicesDeviceIdAgentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.devices>['agent']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareDevicesDeviceIdAgentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareDevicesDeviceIdAgentDevicesQueryKey(
  params: Parameters<typeof client.hardware.devices>[0],
) {
  return ['hardware', '/hardware/devices/{deviceId}/agent-devices', params] as const
}

export function getHardwareDevicesDeviceIdAgentDevicesQueryOptions<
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
  params: Parameters<typeof client.hardware.devices>[0],
  options?: Parameters<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDevicesDeviceIdAgentDevicesQueryKey>
  >({
    queryKey: getHardwareDevicesDeviceIdAgentDevicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .devices(params)
        ['agent-devices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDevicesDeviceIdAgentDevices<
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
  params: () => Parameters<typeof client.hardware.devices>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDevicesDeviceIdAgentDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.devices>['agent-devices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareDevicesDeviceIdAgentDevicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareDevicesDeviceIdParameterHistoryQueryKey(
  params: Parameters<typeof client.hardware.devices>[0],
  options: Parameters<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/devices/{deviceId}/parameter-history', params, keyArgs] as const
}

export function getHardwareDevicesDeviceIdParameterHistoryQueryOptions<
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
  params: Parameters<typeof client.hardware.devices>[0],
  options: Parameters<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareDevicesDeviceIdParameterHistoryQueryKey>
  >({
    queryKey: getHardwareDevicesDeviceIdParameterHistoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .devices(params)
        ['parameter-history'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareDevicesDeviceIdParameterHistory<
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
  params: () => Parameters<typeof client.hardware.devices>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareDevicesDeviceIdParameterHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.hardware.devices>['parameter-history']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getHardwareDevicesDeviceIdParameterHistoryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getHardwareEnergyUsageDeviceIdQueryKey(
  params: Parameters<(typeof client.hardware)['energy-usage']>[0],
  options?: Parameters<ReturnType<(typeof client.hardware)['energy-usage']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/energy-usage/{deviceId}', params, keyArgs] as const
}

export function getHardwareEnergyUsageDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.hardware)['energy-usage']>[0],
  options?: Parameters<ReturnType<(typeof client.hardware)['energy-usage']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareEnergyUsageDeviceIdQueryKey>
  >({
    queryKey: getHardwareEnergyUsageDeviceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware['energy-usage'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareEnergyUsageDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.hardware)['energy-usage']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hardware)['energy-usage']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareEnergyUsageDeviceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.hardware)['energy-usage']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareEnergyUsageDeviceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareGroupsQueryKey(
  options?: Parameters<typeof client.hardware.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/groups', keyArgs] as const
}

export function getHardwareGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareGroupsQueryKey>
  >({
    queryKey: getHardwareGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareGroups<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.groups.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareGroupsGroupIdQueryKey(
  params: Parameters<typeof client.hardware.groups>[0],
) {
  return ['hardware', '/hardware/groups/{groupId}', params] as const
}

export function getHardwareGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hardware.groups>[0],
  options?: Parameters<ReturnType<typeof client.hardware.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareGroupsGroupIdQueryKey>
  >({
    queryKey: getHardwareGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hardware.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareGroupsGroupIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hardware.groups>[0]) {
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
      const { data, error } = await client.hardware.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutHardwareGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hardware.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutHardwareGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHardwareHeatingMarginDevicesQueryKey(
  options?: Parameters<(typeof client.hardware)['heating-margin-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/heating-margin-devices', keyArgs] as const
}

export function getHardwareHeatingMarginDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.hardware)['heating-margin-devices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareHeatingMarginDevicesQueryKey>
  >({
    queryKey: getHardwareHeatingMarginDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware['heating-margin-devices'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareHeatingMarginDevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['heating-margin-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareHeatingMarginDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.hardware)['heating-margin-devices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareHeatingMarginDevicesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHardwareHistoryQueryKey(
  options?: Parameters<typeof client.hardware.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/history', keyArgs] as const
}

export function getHardwareHistoryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.history.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.history.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareHistoryQueryKey>
  >({
    queryKey: getHardwareHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.history.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareHistory<
  TData = Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.history.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hardware.history.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareHistoryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.history.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareHistoryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareSearchDevicesQueryKey(
  options: Parameters<(typeof client.hardware)['search-devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/search-devices', keyArgs] as const
}

export function getHardwareSearchDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.hardware)['search-devices']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareSearchDevicesQueryKey>
  >({
    queryKey: getHardwareSearchDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware['search-devices'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareSearchDevices<
  TData = Extract<
    Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.hardware)['search-devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareSearchDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.hardware)['search-devices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHardwareSearchDevicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareServicesQueryKey(
  options?: Parameters<typeof client.hardware.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware', '/hardware/services', keyArgs] as const
}

export function getHardwareServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.hardware.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.services.get>>['error'], null>,
>(options?: Parameters<typeof client.hardware.services.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hardware.services.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareServicesQueryKey>
  >({
    queryKey: getHardwareServicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware.services.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareServices<
  TData = Extract<
    Awaited<ReturnType<typeof client.hardware.services.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hardware.services.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.hardware.services.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareServicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hardware.services.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHardwareServicesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHardwareServicesServiceIdQueryKey(
  params: Parameters<typeof client.hardware.services>[0],
) {
  return ['hardware', '/hardware/services/{serviceId}', params] as const
}

export function getHardwareServicesServiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hardware.services>[0],
  options?: Parameters<ReturnType<typeof client.hardware.services>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareServicesServiceIdQueryKey>
  >({
    queryKey: getHardwareServicesServiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hardware
        .services(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHardwareServicesServiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hardware.services>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hardware.services>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHardwareServicesServiceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hardware.services>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHardwareServicesServiceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
