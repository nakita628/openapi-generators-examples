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

export function getMerchantsKey() {
  return ['merchants'] as const
}

export function getMerchantsMerchantAccountConnectedDevicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['connectedDevices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantAccount}/connectedDevices',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMerchantsMerchantAccountConnectedDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['connectedDevices']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantAccountConnectedDevicesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .connectedDevices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['connectedDevices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantAccountConnectedDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantAccountConnectedDevicesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .connectedDevices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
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
        .merchants(toValue(params))
        .devices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['devices']>['async']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantAccount}/devices/{deviceId}/status',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantAccountDevicesDeviceIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .devices(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['devices']>['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantAccountDevicesDeviceIdStatusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .devices(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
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
        .merchants(toValue(params))
        .devices(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['devices']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
