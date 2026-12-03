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

export function getMerchantsKey() {
  return ['merchants'] as const
}

export function getMerchantsMerchantAccountConnectedDevicesQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['connectedDevices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantAccount}/connectedDevices', params, keyArgs] as const
}

export function getMerchantsMerchantAccountConnectedDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['connectedDevices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantAccountConnectedDevicesQueryKey>
  >({
    queryKey: getMerchantsMerchantAccountConnectedDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .connectedDevices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantAccountConnectedDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantAccountConnectedDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['connectedDevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantAccountConnectedDevicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantAccountConnectedDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantAccountConnectedDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['connectedDevices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantAccountConnectedDevicesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantAccountDevicesDeviceIdAsyncMutationKey() {
  return ['merchants', '/merchants/{merchantAccount}/devices/{deviceId}/async', 'POST'] as const
}

export function getPostMerchantsMerchantAccountDevicesDeviceIdAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantAccountDevicesDeviceIdAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .devices(params2)
        .async.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantAccountDevicesDeviceIdAsync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']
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
  const mutationDefaults = getPostMerchantsMerchantAccountDevicesDeviceIdAsyncMutationOptions<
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

export function getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantAccount}/devices/{deviceId}/status',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantAccountDevicesDeviceIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey>
  >({
    queryKey: getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .devices(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantAccountDevicesDeviceIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantAccountDevicesDeviceIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantAccountDevicesDeviceIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantAccountDevicesDeviceIdStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantAccountDevicesDeviceIdSyncMutationKey() {
  return ['merchants', '/merchants/{merchantAccount}/devices/{deviceId}/sync', 'POST'] as const
}

export function getPostMerchantsMerchantAccountDevicesDeviceIdSyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantAccountDevicesDeviceIdSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .devices(params2)
        .sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantAccountDevicesDeviceIdSync<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['devices']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['devices']>['sync']['post']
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
  const mutationDefaults = getPostMerchantsMerchantAccountDevicesDeviceIdSyncMutationOptions<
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
