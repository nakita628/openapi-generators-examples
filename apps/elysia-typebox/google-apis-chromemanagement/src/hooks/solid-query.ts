import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1CustomerAppsCountChromeAppRequestsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{customer}/apps:countChromeAppRequests', params, keyArgs] as const
}

export function getV1CustomerAppsCountChromeAppRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerAppsCountChromeAppRequestsQueryKey>
  >({
    queryKey: getV1CustomerAppsCountChromeAppRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['apps:countChromeAppRequests'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerAppsCountChromeAppRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerAppsCountChromeAppRequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['apps:countChromeAppRequests']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerAppsCountChromeAppRequestsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsCountChromeBrowsersNeedingAttentionQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/{customer}/reports:countChromeBrowsersNeedingAttention',
    params,
    keyArgs,
  ] as const
}

export function getV1CustomerReportsCountChromeBrowsersNeedingAttentionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsCountChromeBrowsersNeedingAttentionQueryKey>
  >({
    queryKey: getV1CustomerReportsCountChromeBrowsersNeedingAttentionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:countChromeBrowsersNeedingAttention'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsCountChromeBrowsersNeedingAttention<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerReportsCountChromeBrowsersNeedingAttentionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1>['reports:countChromeBrowsersNeedingAttention']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsCountChromeBrowsersNeedingAttentionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/{customer}/reports:countChromeDevicesReachingAutoExpirationDate',
    params,
    keyArgs,
  ] as const
}

export function getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1
          >['reports:countChromeDevicesReachingAutoExpirationDate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateQueryKey>
  >({
    queryKey: getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:countChromeDevicesReachingAutoExpirationDate'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsCountChromeDevicesReachingAutoExpirationDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1
                >['reports:countChromeDevicesReachingAutoExpirationDate']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1>['reports:countChromeDevicesReachingAutoExpirationDate']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsCountChromeDevicesThatNeedAttentionQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/{customer}/reports:countChromeDevicesThatNeedAttention',
    params,
    keyArgs,
  ] as const
}

export function getV1CustomerReportsCountChromeDevicesThatNeedAttentionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsCountChromeDevicesThatNeedAttentionQueryKey>
  >({
    queryKey: getV1CustomerReportsCountChromeDevicesThatNeedAttentionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:countChromeDevicesThatNeedAttention'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsCountChromeDevicesThatNeedAttention<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerReportsCountChromeDevicesThatNeedAttentionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1>['reports:countChromeDevicesThatNeedAttention']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsCountChromeDevicesThatNeedAttentionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsCountChromeHardwareFleetDevicesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{customer}/reports:countChromeHardwareFleetDevices', params, keyArgs] as const
}

export function getV1CustomerReportsCountChromeHardwareFleetDevicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<
    ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsCountChromeHardwareFleetDevicesQueryKey>
  >({
    queryKey: getV1CustomerReportsCountChromeHardwareFleetDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:countChromeHardwareFleetDevices'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsCountChromeHardwareFleetDevices<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerReportsCountChromeHardwareFleetDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1>['reports:countChromeHardwareFleetDevices']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsCountChromeHardwareFleetDevicesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsCountChromeVersionsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{customer}/reports:countChromeVersions', params, keyArgs] as const
}

export function getV1CustomerReportsCountChromeVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsCountChromeVersionsQueryKey>
  >({
    queryKey: getV1CustomerReportsCountChromeVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:countChromeVersions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsCountChromeVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerReportsCountChromeVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['reports:countChromeVersions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsCountChromeVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsCountInstalledAppsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{customer}/reports:countInstalledApps', params, keyArgs] as const
}

export function getV1CustomerReportsCountInstalledAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsCountInstalledAppsQueryKey>
  >({
    queryKey: getV1CustomerReportsCountInstalledAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:countInstalledApps'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsCountInstalledApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerReportsCountInstalledAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['reports:countInstalledApps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsCountInstalledAppsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1CustomerReportsFindInstalledAppDevicesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{customer}/reports:findInstalledAppDevices', params, keyArgs] as const
}

export function getV1CustomerReportsFindInstalledAppDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomerReportsFindInstalledAppDevicesQueryKey>
  >({
    queryKey: getV1CustomerReportsFindInstalledAppDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        ['reports:findInstalledAppDevices'].get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function createV1CustomerReportsFindInstalledAppDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1CustomerReportsFindInstalledAppDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['reports:findInstalledAppDevices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CustomerReportsFindInstalledAppDevicesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getV1NameQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', params, keyArgs] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1NameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1ParentTelemetryDevicesQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['telemetry']['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/telemetry/devices', params, keyArgs] as const
}

export function getV1ParentTelemetryDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['telemetry']['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentTelemetryDevicesQueryKey>
  >({
    queryKey: getV1ParentTelemetryDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .telemetry.devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentTelemetryDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['devices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['devices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentTelemetryDevicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['telemetry']['devices']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentTelemetryDevicesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ParentTelemetryEventsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['telemetry']['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/telemetry/events', params, keyArgs] as const
}

export function getV1ParentTelemetryEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['telemetry']['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentTelemetryEventsQueryKey>
  >({
    queryKey: getV1ParentTelemetryEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .telemetry.events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentTelemetryEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['events']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentTelemetryEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['telemetry']['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentTelemetryEventsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ParentTelemetryUsersQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['telemetry']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/telemetry/users', params, keyArgs] as const
}

export function getV1ParentTelemetryUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['telemetry']['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentTelemetryUsersQueryKey>
  >({
    queryKey: getV1ParentTelemetryUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .telemetry.users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ParentTelemetryUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['telemetry']['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ParentTelemetryUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['telemetry']['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ParentTelemetryUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
