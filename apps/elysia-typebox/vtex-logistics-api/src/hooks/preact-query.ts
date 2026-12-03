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

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/adddayofweekblocked',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['adddayofweekblocked']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['adddayofweekblocked']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['adddayofweekblocked']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['adddayofweekblocked']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .carriers(params)
        .adddayofweekblocked.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['adddayofweekblocked']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.carriers
              >['adddayofweekblocked']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['adddayofweekblocked']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['adddayofweekblocked']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedMutationOptions<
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

export function getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/getdayofweekblocked',
    params,
  ] as const
}

export function getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options: Parameters<
    ReturnType<typeof client.api.logistics.pvt.configuration.carriers>['getdayofweekblocked']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['getdayofweekblocked']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .carriers(params)
        .getdayofweekblocked.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.carriers
              >['getdayofweekblocked']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.logistics.pvt.configuration.carriers
      >['getdayofweekblocked']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['getdayofweekblocked']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.carriers
              >['getdayofweekblocked']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.api.logistics.pvt.configuration.carriers
      >['getdayofweekblocked']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/carriers/{carrierId}/removedayofweekblocked',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['removedayofweekblocked']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.carriers
          >['removedayofweekblocked']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['removedayofweekblocked']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['removedayofweekblocked']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .carriers(params)
        .removedayofweekblocked.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.carriers
        >['removedayofweekblocked']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.carriers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.carriers
              >['removedayofweekblocked']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['removedayofweekblocked']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.carriers
            >['removedayofweekblocked']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedMutationOptions<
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

export function getApiLogisticsPvtConfigurationDocksQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/docks'] as const
}

export function getApiLogisticsPvtConfigurationDocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationDocksQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationDocksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.docks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationDocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationDocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationDocksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationDocks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationDocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.docks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationDocksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtConfigurationDocksMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationDocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationDocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.docks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationDocks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.docks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.configuration.docks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogisticsPvtConfigurationDocksMutationOptions<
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

export function getApiLogisticsPvtConfigurationDocksDockIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}', params] as const
}

export function getApiLogisticsPvtConfigurationDocksDockIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationDocksDockIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationDocksDockIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationDocksDockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationDocksDockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationDocksDockIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationDocksDockId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationDocksDockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationDocksDockIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLogisticsPvtConfigurationDocksDockId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['delete']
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
  const mutationDefaults = getDeleteApiLogisticsPvtConfigurationDocksDockIdMutationOptions<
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

export function getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}/activation', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .activation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationDocksDockIdActivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['activation']['post']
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
  const mutationDefaults = getPostApiLogisticsPvtConfigurationDocksDockIdActivationMutationOptions<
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

export function getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/docks/{dockId}/deactivation', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .docks(params)
        .deactivation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationDocksDockIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.docks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.docks
              >['deactivation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.docks>['deactivation']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtConfigurationDocksDockIdDeactivationMutationOptions<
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

export function getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/freights/{carrierId}/values/update',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.freights
        >['values']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.freights
          >['values']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.freights
        >['values']['update']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.freights
        >['values']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .freights(params)
        .values.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.logistics.pvt.configuration.freights
        >['values']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.freights
              >['values']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.freights
            >['values']['update']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.freights
            >['values']['update']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateMutationOptions<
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

export function getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/configuration/freights/{carrierId}/{cep}/values',
    params,
    params2,
  ] as const
}

export function getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>['values']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.configuration.freights>
          >['values']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .freights(params)(params2)
        .values.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationFreightsCarrierIdCepValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.configuration.freights>
              >['values']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.freights>
      >['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationFreightsCarrierIdCepValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.freights>
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.freights>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.freights>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.configuration.freights>
              >['values']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.freights>
      >['values']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtConfigurationGeoshapeQueryKey(
  options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/configuration/geoshape', keyArgs] as const
}

export function getApiLogisticsPvtConfigurationGeoshapeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapeQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationGeoshapeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.geoshape.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationGeoshape<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationGeoshapeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationGeoshape<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationGeoshapeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiLogisticsPvtConfigurationGeoshapeMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/geoshape', 'PUT'] as const
}

export function getPutApiLogisticsPvtConfigurationGeoshapeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtConfigurationGeoshapeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.geoshape.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogisticsPvtConfigurationGeoshape<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[0]
          options: Parameters<typeof client.api.logistics.pvt.configuration.geoshape.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiLogisticsPvtConfigurationGeoshapeMutationOptions<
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

export function getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/geoshape/{polygonName}', params] as const
}

export function getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .geoshape(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationGeoshapePolygonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationGeoshapePolygonName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationGeoshapePolygonNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/geoshape/{polygonName}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .geoshape(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLogisticsPvtConfigurationGeoshapePolygonName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.geoshape>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.geoshape>['delete']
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
  const mutationDefaults = getDeleteApiLogisticsPvtConfigurationGeoshapePolygonNameMutationOptions<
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

export function getApiLogisticsPvtConfigurationHolidaysQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays'] as const
}

export function getApiLogisticsPvtConfigurationHolidaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationHolidaysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.holidays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationHolidaysQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.holidays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationHolidaysQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', params] as const
}

export function getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .holidays(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationHolidaysHolidayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationHolidaysHolidayId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationHolidaysHolidayIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', 'PUT'] as const
}

export function getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .holidays(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['put']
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
  const mutationDefaults = getPutApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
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

export function getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/holidays/{holidayId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .holidays(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLogisticsPvtConfigurationHolidaysHolidayId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.holidays>['delete']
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
  const mutationDefaults = getDeleteApiLogisticsPvtConfigurationHolidaysHolidayIdMutationOptions<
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

export function getApiLogisticsPvtConfigurationPickuppointsQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints'] as const
}

export function getApiLogisticsPvtConfigurationPickuppointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationPickuppointsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.pickuppoints.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationPickuppoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationPickuppointsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationPickuppoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationPickuppointsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey(
  options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/_search', keyArgs] as const
}

export function getApiLogisticsPvtConfigurationPickuppointsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.pickuppoints._search.get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationPickuppointsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationPickuppointsSearchQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationPickuppointsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints._search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationPickuppointsSearchQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', params] as const
}

export function getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: Parameters<
    ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .pickuppoints(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationPickuppointsPickupPointIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', 'PUT'] as const
}

export function getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .pickuppoints(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['put']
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
  const mutationDefaults =
    getPutApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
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

export function getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .pickuppoints(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.pickuppoints>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.pickuppoints>['delete']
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
  const mutationDefaults =
    getDeleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdMutationOptions<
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

export function getApiLogisticsPvtConfigurationWarehousesQueryKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses'] as const
}

export function getApiLogisticsPvtConfigurationWarehousesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationWarehousesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.warehouses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationWarehouses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationWarehousesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationWarehouses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationWarehousesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtConfigurationWarehousesMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses', 'POST'] as const
}

export function getPostApiLogisticsPvtConfigurationWarehousesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationWarehousesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration.warehouses.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationWarehouses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.configuration.warehouses.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogisticsPvtConfigurationWarehousesMutationOptions<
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

export function getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
) {
  return ['api', '/api/logistics/pvt/configuration/warehouses/{warehouseId}', params] as const
}

export function getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: Parameters<
    ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtConfigurationWarehousesWarehouseIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationKey() {
  return ['api', '/api/logistics/pvt/configuration/warehouses/{warehouseId}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLogisticsPvtConfigurationWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['delete']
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
  const mutationDefaults =
    getDeleteApiLogisticsPvtConfigurationWarehousesWarehouseIdMutationOptions<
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

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/warehouses/{warehouseId}/activation',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .activation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['activation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.warehouses
              >['activation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['activation']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['activation']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationMutationOptions<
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

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/configuration/warehouses/{warehouseId}/deactivation',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.logistics.pvt.configuration.warehouses
          >['deactivation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.configuration
        .warehouses(params)
        .deactivation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.configuration.warehouses>['deactivation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.configuration.warehouses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.configuration.warehouses
              >['deactivation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['deactivation']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.configuration.warehouses
            >['deactivation']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationMutationOptions<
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

export function getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{itemId}/warehouses/{warehouseId}/dispatched',
    params,
    params2,
  ] as const
}

export function getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['dispatched']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['dispatched']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .dispatched.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['dispatched']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['dispatched']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['dispatched']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['dispatched']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['dispatched']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}',
    params,
    params2,
  ] as const
}

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .docks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryItemsSkuIdDocksDockId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryItemsSkuIdDocksDockId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}/warehouses/{warehouseId}',
    params,
    params2,
    params3,
  ] as const
}

export function getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
            >['warehouses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .docks(params2)
        .warehouses(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
                >['warehouses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
        >['warehouses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
          >['warehouses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']>['warehouses']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
                >['warehouses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['docks']
        >['warehouses']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}',
    params,
    params2,
  ] as const
}

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots',
    params,
    params2,
  ] as const
}

export function getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .supplyLots.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['supplyLots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
        >['supplyLots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
      >['supplyLots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}',
    'PUT',
  ] as const
}

export function getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .supplyLots(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
                >['supplyLots']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
            >['put']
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
  const mutationDefaults =
    getPutApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}/transfer',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['transfer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
            >['supplyLots']
          >['transfer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['transfer']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['transfer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .items(params)
        .warehouses(params2)
        .supplyLots(params3)
        .transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
          >['supplyLots']
        >['transfer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.items>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
    >['supplyLots']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
                >['supplyLots']
              >['transfer']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
            >['transfer']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.items>['warehouses']
              >['supplyLots']
            >['transfer']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtInventoryReservationsMutationKey() {
  return ['api', '/api/logistics/pvt/inventory/reservations', 'POST'] as const
}

export function getPostApiLogisticsPvtInventoryReservationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory.reservations.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtInventoryReservations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.inventory.reservations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.inventory.reservations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogisticsPvtInventoryReservationsMutationOptions<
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

export function getApiLogisticsPvtInventoryReservationsReservationIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
) {
  return ['api', '/api/logistics/pvt/inventory/reservations/{reservationId}', params] as const
}

export function getApiLogisticsPvtInventoryReservationsReservationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryReservationsReservationIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryReservationsReservationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryReservationsReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryReservationsReservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryReservationsReservationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryReservationsReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryReservationsReservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryReservationsReservationIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/acknowledge',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtInventoryReservationsReservationIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['acknowledge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.logistics.pvt.inventory.reservations
              >['acknowledge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.inventory.reservations
            >['acknowledge']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.api.logistics.pvt.inventory.reservations
            >['acknowledge']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeMutationOptions<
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

export function getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/cancel',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtInventoryReservationsReservationIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['cancel']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtInventoryReservationsReservationIdCancelMutationOptions<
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

export function getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{reservationId}/confirm',
    'POST',
  ] as const
}

export function getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)
        .confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtInventoryReservationsReservationIdConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.logistics.pvt.inventory.reservations>['confirm']['post']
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
  const mutationDefaults =
    getPostApiLogisticsPvtInventoryReservationsReservationIdConfirmMutationOptions<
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

export function getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
) {
  return [
    'api',
    '/api/logistics/pvt/inventory/reservations/{warehouseId}/{skuId}',
    params,
    params2,
  ] as const
}

export function getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .reservations(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventoryReservationsWarehouseIdSkuId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventoryReservationsWarehouseIdSkuId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.reservations>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.reservations>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiLogisticsPvtInventorySkusSkuIdQueryKey(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
) {
  return ['api', '/api/logistics/pvt/inventory/skus/{skuId}', params] as const
}

export function getApiLogisticsPvtInventorySkusSkuIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtInventorySkusSkuIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtInventorySkusSkuIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .skus(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtInventorySkusSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventorySkusSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtInventorySkusSkuIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtInventorySkusSkuId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtInventorySkusSkuIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtInventorySkusSkuIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationKey() {
  return [
    'api',
    '/api/logistics/pvt/inventory/skus/{skuId}/warehouses/{warehouseId}',
    'PUT',
  ] as const
}

export function getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.inventory
        .skus(params)
        .warehouses(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.logistics.pvt.inventory.skus>[0],
  params2: Parameters<ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
            >['put']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.api.logistics.pvt.inventory.skus>['warehouses']
            >['put']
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
  const mutationDefaults =
    getPutApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdMutationOptions<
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

export function getApiLogisticsPvtShippingPoliciesQueryKey(
  options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/logistics/pvt/shipping-policies', keyArgs] as const
}

export function getApiLogisticsPvtShippingPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtShippingPoliciesQueryKey>
  >({
    queryKey: getApiLogisticsPvtShippingPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtShippingPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtShippingPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtShippingPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtShippingPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtShippingPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtShippingPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiLogisticsPvtShippingPoliciesMutationKey() {
  return ['api', '/api/logistics/pvt/shipping-policies', 'POST'] as const
}

export function getPostApiLogisticsPvtShippingPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
      options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtShippingPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtShippingPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[0]
          options: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogisticsPvtShippingPoliciesMutationOptions<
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

export function getApiLogisticsPvtShippingPoliciesIdQueryKey(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
) {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', params] as const
}

export function getApiLogisticsPvtShippingPoliciesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: Parameters<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiLogisticsPvtShippingPoliciesIdQueryKey>
  >({
    queryKey: getApiLogisticsPvtShippingPoliciesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiLogisticsPvtShippingPoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtShippingPoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiLogisticsPvtShippingPoliciesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiLogisticsPvtShippingPoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiLogisticsPvtShippingPoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiLogisticsPvtShippingPoliciesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiLogisticsPvtShippingPoliciesIdMutationKey() {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', 'PUT'] as const
}

export function getPutApiLogisticsPvtShippingPoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>[0]
      options: Parameters<
        ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiLogisticsPvtShippingPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['put']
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
  const mutationDefaults = getPutApiLogisticsPvtShippingPoliciesIdMutationOptions<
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

export function getDeleteApiLogisticsPvtShippingPoliciesIdMutationKey() {
  return ['api', '/api/logistics/pvt/shipping-policies/{id}', 'DELETE'] as const
}

export function getDeleteApiLogisticsPvtShippingPoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiLogisticsPvtShippingPoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt['shipping-policies'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiLogisticsPvtShippingPoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api.logistics.pvt)['shipping-policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api.logistics.pvt)['shipping-policies']>['delete']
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
  const mutationDefaults = getDeleteApiLogisticsPvtShippingPoliciesIdMutationOptions<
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

export function getPostApiLogisticsPvtShippingCalculateMutationKey() {
  return ['api', '/api/logistics/pvt/shipping/calculate', 'POST'] as const
}

export function getPostApiLogisticsPvtShippingCalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
      options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiLogisticsPvtShippingCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.logistics.pvt.shipping.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiLogisticsPvtShippingCalculate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.logistics.pvt.shipping.calculate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[0]
          options: Parameters<typeof client.api.logistics.pvt.shipping.calculate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiLogisticsPvtShippingCalculateMutationOptions<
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
