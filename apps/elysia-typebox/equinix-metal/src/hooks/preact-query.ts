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

export function getApiKeysKey() {
  return ['api-keys'] as const
}

export function getBatchesKey() {
  return ['batches'] as const
}

export function getBgpKey() {
  return ['bgp'] as const
}

export function getBgpDynamicNeighborsKey() {
  return ['bgp-dynamic-neighbors'] as const
}

export function getCapacityKey() {
  return ['capacity'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getDevicesKey() {
  return ['devices'] as const
}

export function getEmailsKey() {
  return ['emails'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getFacilitiesKey() {
  return ['facilities'] as const
}

export function getHardwareReservationsKey() {
  return ['hardware-reservations'] as const
}

export function getIncidentsKey() {
  return ['incidents'] as const
}

export function getInvitationsKey() {
  return ['invitations'] as const
}

export function getInvoicesKey() {
  return ['invoices'] as const
}

export function getIpsKey() {
  return ['ips'] as const
}

export function getLicensesKey() {
  return ['licenses'] as const
}

export function getLocationsKey() {
  return ['locations'] as const
}

export function getMarketKey() {
  return ['market'] as const
}

export function getMembershipsKey() {
  return ['memberships'] as const
}

export function getMetalGatewaysKey() {
  return ['metal-gateways'] as const
}

export function getOperatingSystemVersionsKey() {
  return ['operating-system-versions'] as const
}

export function getOperatingSystemsKey() {
  return ['operating-systems'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPaymentMethodsKey() {
  return ['payment-methods'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getPortsKey() {
  return ['ports'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getResetPasswordKey() {
  return ['reset-password'] as const
}

export function getRoutesKey() {
  return ['routes'] as const
}

export function getSpotMarketRequestsKey() {
  return ['spot-market-requests'] as const
}

export function getSshKeysKey() {
  return ['ssh-keys'] as const
}

export function getSupportRequestsKey() {
  return ['support-requests'] as const
}

export function getTransfersKey() {
  return ['transfers'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUserdataKey() {
  return ['userdata'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getVerifyEmailKey() {
  return ['verify-email'] as const
}

export function getVirtualCircuitsKey() {
  return ['virtual-circuits'] as const
}

export function getVirtualNetworksKey() {
  return ['virtual-networks'] as const
}

export function getVrfsKey() {
  return ['vrfs'] as const
}

export function getDeleteApiKeysIdMutationKey() {
  return ['api-keys', '/api-keys/{id}', 'DELETE'] as const
}

export function getDeleteApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['api-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBatchesIdQueryKey(
  params: Parameters<typeof client.batches>[0],
  options?: Parameters<ReturnType<typeof client.batches>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batches', '/batches/{id}', params, keyArgs] as const
}

export function getBatchesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: Parameters<ReturnType<typeof client.batches>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBatchesIdQueryKey>
  >({
    queryKey: getBatchesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .batches(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBatchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBatchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBatchesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBatchesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBatchesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBatchesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteBatchesIdMutationKey() {
  return ['batches', '/batches/{id}', 'DELETE'] as const
}

export function getDeleteBatchesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.batches>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.batches>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBatchesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.batches(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.batches>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBatchesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBgpSessionsIdQueryKey(
  params: Parameters<typeof client.bgp.sessions>[0],
  options?: Parameters<ReturnType<typeof client.bgp.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bgp', '/bgp/sessions/{id}', params, keyArgs] as const
}

export function getBgpSessionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bgp.sessions>[0],
  options?: Parameters<ReturnType<typeof client.bgp.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBgpSessionsIdQueryKey>
  >({
    queryKey: getBgpSessionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bgp
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBgpSessionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bgp.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBgpSessionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bgp.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBgpSessionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBgpSessionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.bgp.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBgpSessionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.bgp.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBgpSessionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutBgpSessionsIdMutationKey() {
  return ['bgp', '/bgp/sessions/{id}', 'PUT'] as const
}

export function getPutBgpSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bgp.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.bgp.sessions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.bgp.sessions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutBgpSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bgp.sessions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutBgpSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bgp.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.bgp.sessions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.bgp.sessions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutBgpSessionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteBgpSessionsIdMutationKey() {
  return ['bgp', '/bgp/sessions/{id}', 'DELETE'] as const
}

export function getDeleteBgpSessionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.bgp.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.bgp.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.bgp.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBgpSessionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bgp.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBgpSessionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.bgp.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.bgp.sessions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.bgp.sessions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.bgp.sessions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBgpSessionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBgpDynamicNeighborsIdQueryKey(
  params: Parameters<(typeof client)['bgp-dynamic-neighbors']>[0],
  options?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bgp-dynamic-neighbors', '/bgp-dynamic-neighbors/{id}', params, keyArgs] as const
}

export function getBgpDynamicNeighborsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bgp-dynamic-neighbors']>[0],
  options?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBgpDynamicNeighborsIdQueryKey>
  >({
    queryKey: getBgpDynamicNeighborsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['bgp-dynamic-neighbors'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBgpDynamicNeighborsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bgp-dynamic-neighbors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBgpDynamicNeighborsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getBgpDynamicNeighborsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseBgpDynamicNeighborsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['bgp-dynamic-neighbors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBgpDynamicNeighborsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getBgpDynamicNeighborsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteBgpDynamicNeighborsIdMutationKey() {
  return ['bgp-dynamic-neighbors', '/bgp-dynamic-neighbors/{id}', 'DELETE'] as const
}

export function getDeleteBgpDynamicNeighborsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['bgp-dynamic-neighbors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBgpDynamicNeighborsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['bgp-dynamic-neighbors'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBgpDynamicNeighborsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['bgp-dynamic-neighbors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['bgp-dynamic-neighbors']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBgpDynamicNeighborsIdMutationOptions<TError, TOnMutateResult>(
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

export function getCapacityQueryKey() {
  return ['capacity', '/capacity'] as const
}

export function getCapacityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.capacity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.get>>['error'], null>,
>(options?: Parameters<typeof client.capacity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.capacity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCapacityQueryKey>
  >({
    queryKey: getCapacityQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.capacity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCapacity<
  TData = Extract<Awaited<ReturnType<typeof client.capacity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.capacity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.capacity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCapacityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCapacity<
  TData = Extract<Awaited<ReturnType<typeof client.capacity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.capacity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.capacity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCapacityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCapacityMutationKey() {
  return ['capacity', '/capacity', 'POST'] as const
}

export function getPostCapacityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.capacity.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.capacity.post>[0]
      options?: Parameters<typeof client.capacity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.capacity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCapacity<
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.capacity.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.capacity.post>[0]
          options?: Parameters<typeof client.capacity.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCapacityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCapacityMetrosQueryKey() {
  return ['capacity', '/capacity/metros'] as const
}

export function getCapacityMetrosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.capacity.metros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.metros.get>>['error'], null>,
>(options?: Parameters<typeof client.capacity.metros.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.capacity.metros.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCapacityMetrosQueryKey>
  >({
    queryKey: getCapacityMetrosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.capacity.metros.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCapacityMetros<
  TData = Extract<Awaited<ReturnType<typeof client.capacity.metros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.metros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.capacity.metros.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCapacityMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.capacity.metros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCapacityMetrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCapacityMetros<
  TData = Extract<Awaited<ReturnType<typeof client.capacity.metros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.metros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.capacity.metros.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCapacityMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.capacity.metros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCapacityMetrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCapacityMetrosMutationKey() {
  return ['capacity', '/capacity/metros', 'POST'] as const
}

export function getPostCapacityMetrosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.metros.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.capacity.metros.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.capacity.metros.post>[0]
      options?: Parameters<typeof client.capacity.metros.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCapacityMetrosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.capacity.metros.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCapacityMetros<
  TError = Exclude<Awaited<ReturnType<typeof client.capacity.metros.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.capacity.metros.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.capacity.metros.post>[0]
          options?: Parameters<typeof client.capacity.metros.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCapacityMetrosMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdQueryKey(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{connection_id}', params, keyArgs] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connection_id}', 'PUT'] as const
}

export function getPutConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.connections>['put']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.connections>['put']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteConnectionsConnectionIdMutationKey() {
  return ['connections', '/connections/{connection_id}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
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

export function getConnectionsConnectionIdEventsQueryKey(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{connection_id}/events', params, keyArgs] as const
}

export function getConnectionsConnectionIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdEventsQueryKey>
  >({
    queryKey: getConnectionsConnectionIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdPortsQueryKey(
  params: Parameters<typeof client.connections>[0],
) {
  return ['connections', '/connections/{connection_id}/ports', params] as const
}

export function getConnectionsConnectionIdPortsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['ports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdPortsQueryKey>
  >({
    queryKey: getConnectionsConnectionIdPortsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .ports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionIdPorts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdPortsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionIdPorts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['ports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['ports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdPortsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdVirtualCircuitsQueryKey(
  params: Parameters<typeof client.connections>[0],
) {
  return ['connections', '/connections/{connection_id}/virtual-circuits', params] as const
}

export function getConnectionsConnectionIdVirtualCircuitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: Parameters<ReturnType<typeof client.connections>['virtual-circuits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdVirtualCircuitsQueryKey>
  >({
    queryKey: getConnectionsConnectionIdVirtualCircuitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        ['virtual-circuits'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionIdVirtualCircuits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdVirtualCircuitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['virtual-circuits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdVirtualCircuitsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionIdVirtualCircuits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.connections>['virtual-circuits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdVirtualCircuitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.connections>['virtual-circuits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdVirtualCircuitsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdPortsIdQueryKey(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connections',
    '/connections/{connection_id}/ports/{id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConnectionsConnectionIdPortsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdPortsIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdPortsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .ports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionIdPortsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdPortsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionIdPortsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.connections>['ports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdPortsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdPortsIdEventsQueryKey(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connections',
    '/connections/{connection_id}/ports/{id}/events',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConnectionsConnectionIdPortsIdEventsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdPortsIdEventsQueryKey>
  >({
    queryKey: getConnectionsConnectionIdPortsIdEventsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .ports(params2)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionIdPortsIdEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdPortsIdEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionIdPortsIdEvents<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.connections>['ports']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdPortsIdEventsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryKey(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'connections',
    '/connections/{connection_id}/ports/{port_id}/virtual-circuits',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryKey>
  >({
    queryKey: getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .connections(params)
        .ports(params2)
        ['virtual-circuits'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConnectionsConnectionIdPortsPortIdVirtualCircuits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConnectionsConnectionIdPortsPortIdVirtualCircuits<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConnectionsConnectionIdPortsPortIdVirtualCircuitsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConnectionsConnectionIdPortsPortIdVirtualCircuitsMutationKey() {
  return [
    'connections',
    '/connections/{connection_id}/ports/{port_id}/virtual-circuits',
    'POST',
  ] as const
}

export function getPostConnectionsConnectionIdPortsPortIdVirtualCircuitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsConnectionIdPortsPortIdVirtualCircuitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .connections(params)
        .ports(params2)
        ['virtual-circuits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConnectionsConnectionIdPortsPortIdVirtualCircuits<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['ports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.connections>['ports']>['virtual-circuits']['post']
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
  const mutationDefaults = getPostConnectionsConnectionIdPortsPortIdVirtualCircuitsMutationOptions<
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

export function getDevicesIdQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}', params, keyArgs] as const
}

export function getDevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdQueryKey>
  >({
    queryKey: getDevicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDevicesIdMutationKey() {
  return ['devices', '/devices/{id}', 'PUT'] as const
}

export function getPutDevicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDevicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDevicesIdMutationKey() {
  return ['devices', '/devices/{id}', 'DELETE'] as const
}

export function getDeleteDevicesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.devices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDevicesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.devices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDevicesIdActionsMutationKey() {
  return ['devices', '/devices/{id}/actions', 'POST'] as const
}

export function getPostDevicesIdActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['actions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['actions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['actions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['actions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicesIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['actions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['actions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['actions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['actions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesIdActionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesIdBandwidthQueryKey(
  params: Parameters<typeof client.devices>[0],
  options: Parameters<ReturnType<typeof client.devices>['bandwidth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/bandwidth', params, keyArgs] as const
}

export function getDevicesIdBandwidthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: Parameters<ReturnType<typeof client.devices>['bandwidth']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdBandwidthQueryKey>
  >({
    queryKey: getDevicesIdBandwidthQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .bandwidth.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdBandwidth<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdBandwidthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.devices>['bandwidth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDevicesIdBandwidthQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdBandwidth<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bandwidth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdBandwidthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.devices>['bandwidth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDevicesIdBandwidthQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdBgpNeighborsQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/bgp/neighbors', params, keyArgs] as const
}

export function getDevicesIdBgpNeighborsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdBgpNeighborsQueryKey>
  >({
    queryKey: getDevicesIdBgpNeighborsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .bgp.neighbors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdBgpNeighbors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdBgpNeighborsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesIdBgpNeighborsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesIdBgpNeighbors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdBgpNeighborsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['bgp']['neighbors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesIdBgpNeighborsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesIdBgpSessionsQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/bgp/sessions', params, keyArgs] as const
}

export function getDevicesIdBgpSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdBgpSessionsQueryKey>
  >({
    queryKey: getDevicesIdBgpSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .bgp.sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdBgpSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdBgpSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesIdBgpSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesIdBgpSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdBgpSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesIdBgpSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDevicesIdBgpSessionsMutationKey() {
  return ['devices', '/devices/{id}/bgp/sessions', 'POST'] as const
}

export function getPostDevicesIdBgpSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesIdBgpSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).bgp.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicesIdBgpSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['bgp']['sessions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['bgp']['sessions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesIdBgpSessionsMutationOptions<TError, TOnMutateResult>(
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

export function getDevicesIdCustomdataQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{id}/customdata', params] as const
}

export function getDevicesIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['customdata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdCustomdataQueryKey>
  >({
    queryKey: getDevicesIdCustomdataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesIdCustomdataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesIdCustomdataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesIdDiagnosticsScreenshotQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{id}/diagnostics/screenshot', params] as const
}

export function getDevicesIdDiagnosticsScreenshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdDiagnosticsScreenshotQueryKey>
  >({
    queryKey: getDevicesIdDiagnosticsScreenshotQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .diagnostics.screenshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdDiagnosticsScreenshot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdDiagnosticsScreenshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesIdDiagnosticsScreenshotQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesIdDiagnosticsScreenshot<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdDiagnosticsScreenshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['diagnostics']['screenshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesIdDiagnosticsScreenshotQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesIdDiagnosticsHealthRollupQueryKey(
  params: Parameters<typeof client.devices>[0],
) {
  return ['devices', '/devices/{id}/diagnostics/health/rollup', params] as const
}

export function getDevicesIdDiagnosticsHealthRollupQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<
    ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdDiagnosticsHealthRollupQueryKey>
  >({
    queryKey: getDevicesIdDiagnosticsHealthRollupQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .diagnostics.health.rollup.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdDiagnosticsHealthRollup<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdDiagnosticsHealthRollupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesIdDiagnosticsHealthRollupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesIdDiagnosticsHealthRollup<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdDiagnosticsHealthRollupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.devices>['diagnostics']['health']['rollup']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesIdDiagnosticsHealthRollupQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesIdEventsQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/events', params, keyArgs] as const
}

export function getDevicesIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdEventsQueryKey>
  >({
    queryKey: getDevicesIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdFirmwareSetsQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{id}/firmware-sets', params] as const
}

export function getDevicesIdFirmwareSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['firmware-sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdFirmwareSetsQueryKey>
  >({
    queryKey: getDevicesIdFirmwareSetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        ['firmware-sets'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdFirmwareSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdFirmwareSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['firmware-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesIdFirmwareSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesIdFirmwareSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['firmware-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdFirmwareSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['firmware-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesIdFirmwareSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDevicesIdIpsQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/ips', params, keyArgs] as const
}

export function getDevicesIdIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdIpsQueryKey>
  >({
    queryKey: getDevicesIdIpsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .ips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDevicesIdIpsMutationKey() {
  return ['devices', '/devices/{id}/ips', 'POST'] as const
}

export function getPostDevicesIdIpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.devices>['ips']['post']>[0]
      options?: Parameters<ReturnType<typeof client.devices>['ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDevicesIdIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.devices(params).ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDevicesIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.devices>['ips']['post']>[0]
          options?: Parameters<ReturnType<typeof client.devices>['ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDevicesIdIpsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDevicesIdMetadataQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{id}/metadata', params] as const
}

export function getDevicesIdMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdMetadataQueryKey>
  >({
    queryKey: getDevicesIdMetadataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdMetadataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['metadata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdMetadataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdSshKeysQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['ssh-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/ssh-keys', params, keyArgs] as const
}

export function getDevicesIdSshKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['ssh-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdSshKeysQueryKey>
  >({
    queryKey: getDevicesIdSshKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        ['ssh-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdSshKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['ssh-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdSshKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdTrafficQueryKey(
  params: Parameters<typeof client.devices>[0],
  options: Parameters<ReturnType<typeof client.devices>['traffic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/traffic', params, keyArgs] as const
}

export function getDevicesIdTrafficQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: Parameters<ReturnType<typeof client.devices>['traffic']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdTrafficQueryKey>
  >({
    queryKey: getDevicesIdTrafficQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .traffic.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdTraffic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdTrafficQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.devices>['traffic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDevicesIdTrafficQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdTraffic<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['traffic']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdTrafficQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.devices>['traffic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDevicesIdTrafficQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdUsagesQueryKey(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['usages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['devices', '/devices/{id}/usages', params, keyArgs] as const
}

export function getDevicesIdUsagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['usages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdUsagesQueryKey>
  >({
    queryKey: getDevicesIdUsagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .usages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdUsagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['usages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdUsagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesIdUserdataQueryKey(params: Parameters<typeof client.devices>[0]) {
  return ['devices', '/devices/{id}/userdata', params] as const
}

export function getDevicesIdUserdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: Parameters<ReturnType<typeof client.devices>['userdata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesIdUserdataQueryKey>
  >({
    queryKey: getDevicesIdUserdataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .userdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesIdUserdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdUserdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['userdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDevicesIdUserdataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDevicesIdUserdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.devices>['userdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesIdUserdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.devices>['userdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDevicesIdUserdataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDevicesInstanceIdIpsIdCustomdataQueryKey(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['ips']>[0],
) {
  return ['devices', '/devices/{instance_id}/ips/{id}/customdata', params, params2] as const
}

export function getDevicesInstanceIdIpsIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['ips']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDevicesInstanceIdIpsIdCustomdataQueryKey>
  >({
    queryKey: getDevicesInstanceIdIpsIdCustomdataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .devices(params)
        .ips(params2)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDevicesInstanceIdIpsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['ips']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesInstanceIdIpsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDevicesInstanceIdIpsIdCustomdataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDevicesInstanceIdIpsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.devices>[0],
  params2: Parameters<ReturnType<typeof client.devices>['ips']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDevicesInstanceIdIpsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.devices>['ips']>['customdata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDevicesInstanceIdIpsIdCustomdataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmailsMutationKey() {
  return ['emails', '/emails', 'POST'] as const
}

export function getPostEmailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.emails.post>[0]
      options?: Parameters<typeof client.emails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmails<
  TError = Exclude<Awaited<ReturnType<typeof client.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.emails.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.emails.post>[0]
          options?: Parameters<typeof client.emails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmailsIdQueryKey(params: Parameters<typeof client.emails>[0]) {
  return ['emails', '/emails/{id}', params] as const
}

export function getEmailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: Parameters<ReturnType<typeof client.emails>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmailsIdQueryKey>
  >({
    queryKey: getEmailsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .emails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.emails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmailsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutEmailsIdMutationKey() {
  return ['emails', '/emails/{id}', 'PUT'] as const
}

export function getPutEmailsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.emails>['put']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmailsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.emails>['put']>[0]
          options?: Parameters<ReturnType<typeof client.emails>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEmailsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteEmailsIdMutationKey() {
  return ['emails', '/emails/{id}', 'DELETE'] as const
}

export function getDeleteEmailsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.emails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.emails>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.emails>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.emails(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmailsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.emails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.emails>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.emails>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.emails>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEmailsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsQueryKey(options?: Parameters<typeof client.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events', keyArgs] as const
}

export function getEventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(options?: Parameters<typeof client.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsQueryKey>
  >({
    queryKey: getEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvents<
  TData = Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEventsIdQueryKey(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/{id}', params, keyArgs] as const
}

export function getEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: Parameters<ReturnType<typeof client.events>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsIdQueryKey>
  >({
    queryKey: getEventsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.events>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.events>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFacilitiesQueryKey(options?: Parameters<typeof client.facilities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['facilities', '/facilities', keyArgs] as const
}

export function getFacilitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(options?: Parameters<typeof client.facilities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFacilitiesQueryKey>
  >({
    queryKey: getFacilitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.facilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFacilities<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.facilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFacilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFacilities<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.facilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFacilitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHardwareReservationsIdQueryKey(
  params: Parameters<(typeof client)['hardware-reservations']>[0],
  options?: Parameters<ReturnType<(typeof client)['hardware-reservations']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hardware-reservations', '/hardware-reservations/{id}', params, keyArgs] as const
}

export function getHardwareReservationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hardware-reservations']>[0],
  options?: Parameters<ReturnType<(typeof client)['hardware-reservations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHardwareReservationsIdQueryKey>
  >({
    queryKey: getHardwareReservationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['hardware-reservations'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHardwareReservationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hardware-reservations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHardwareReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['hardware-reservations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHardwareReservationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHardwareReservationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['hardware-reservations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHardwareReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['hardware-reservations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHardwareReservationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostHardwareReservationsIdActivateMutationKey() {
  return ['hardware-reservations', '/hardware-reservations/{id}/activate', 'POST'] as const
}

export function getPostHardwareReservationsIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['hardware-reservations']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['hardware-reservations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['hardware-reservations']>['activate']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['hardware-reservations']>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareReservationsIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['hardware-reservations'](params).activate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareReservationsIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['hardware-reservations']>['activate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hardware-reservations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['hardware-reservations']>['activate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['hardware-reservations']>['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['hardware-reservations']>['activate']['post']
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
  const mutationDefaults = getPostHardwareReservationsIdActivateMutationOptions<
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

export function getPostHardwareReservationsIdMoveMutationKey() {
  return ['hardware-reservations', '/hardware-reservations/{id}/move', 'POST'] as const
}

export function getPostHardwareReservationsIdMoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['hardware-reservations']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHardwareReservationsIdMoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['hardware-reservations'](params).move.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHardwareReservationsIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['hardware-reservations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['hardware-reservations']>['move']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['hardware-reservations']>['move']['post']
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
  const mutationDefaults = getPostHardwareReservationsIdMoveMutationOptions<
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

export function getIncidentsQueryKey(options?: Parameters<typeof client.incidents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['incidents', '/incidents', keyArgs] as const
}

export function getIncidentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(options?: Parameters<typeof client.incidents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIncidentsQueryKey>
  >({
    queryKey: getIncidentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.incidents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIncidents<
  TData = Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.incidents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.incidents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIncidentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.incidents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIncidentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInvitationsQueryKey(options?: Parameters<typeof client.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations', keyArgs] as const
}

export function getInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsQueryKey>
  >({
    queryKey: getInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInvitationsIdQueryKey(
  params: Parameters<typeof client.invitations>[0],
  options?: Parameters<ReturnType<typeof client.invitations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations/{id}', params, keyArgs] as const
}

export function getInvitationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: Parameters<ReturnType<typeof client.invitations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsIdQueryKey>
  >({
    queryKey: getInvitationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invitations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutInvitationsIdMutationKey() {
  return ['invitations', '/invitations/{id}', 'PUT'] as const
}

export function getPutInvitationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invitations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invitations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.invitations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutInvitationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invitations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.invitations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutInvitationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteInvitationsIdMutationKey() {
  return ['invitations', '/invitations/{id}', 'DELETE'] as const
}

export function getDeleteInvitationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.invitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInvitationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.invitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.invitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.invitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInvitationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvoicesIdQueryKey(params: Parameters<typeof client.invoices>[0]) {
  return ['invoices', '/invoices/{id}', params] as const
}

export function getInvoicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: Parameters<ReturnType<typeof client.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInvoicesIdQueryKey>
  >({
    queryKey: getInvoicesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInvoicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvoicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpsIdQueryKey(
  params: Parameters<typeof client.ips>[0],
  options?: Parameters<ReturnType<typeof client.ips>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ips', '/ips/{id}', params, keyArgs] as const
}

export function getIpsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: Parameters<ReturnType<typeof client.ips>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpsIdQueryKey>
  >({
    queryKey: getIpsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'DELETE'] as const
}

export function getDeleteIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ips>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ips>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIpsIdMutationKey() {
  return ['ips', '/ips/{id}', 'PATCH'] as const
}

export function getPatchIpsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ips>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIpsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIpsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ips>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ips>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIpsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIpsIdAvailableQueryKey(
  params: Parameters<typeof client.ips>[0],
  options: Parameters<ReturnType<typeof client.ips>['available']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ips', '/ips/{id}/available', params, keyArgs] as const
}

export function getIpsIdAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips>[0],
  options: Parameters<ReturnType<typeof client.ips>['available']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpsIdAvailableQueryKey>
  >({
    queryKey: getIpsIdAvailableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ips(params)
        .available.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsIdAvailable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ips>['available']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getIpsIdAvailableQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsIdAvailable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['available']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.ips>['available']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getIpsIdAvailableQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIpsIdCustomdataQueryKey(params: Parameters<typeof client.ips>[0]) {
  return ['ips', '/ips/{id}/customdata', params] as const
}

export function getIpsIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips>[0],
  options?: Parameters<ReturnType<typeof client.ips>['customdata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIpsIdCustomdataQueryKey>
  >({
    queryKey: getIpsIdCustomdataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ips(params)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIpsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIpsIdCustomdataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIpsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ips>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIpsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ips>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIpsIdCustomdataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLicensesIdQueryKey(
  params: Parameters<typeof client.licenses>[0],
  options?: Parameters<ReturnType<typeof client.licenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['licenses', '/licenses/{id}', params, keyArgs] as const
}

export function getLicensesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.licenses>[0],
  options?: Parameters<ReturnType<typeof client.licenses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLicensesIdQueryKey>
  >({
    queryKey: getLicensesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .licenses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLicensesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.licenses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.licenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLicensesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLicensesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.licenses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licenses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLicensesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.licenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLicensesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutLicensesIdMutationKey() {
  return ['licenses', '/licenses/{id}', 'PUT'] as const
}

export function getPutLicensesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licenses>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licenses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licenses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.licenses>['put']>[0]
      options?: Parameters<ReturnType<typeof client.licenses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLicensesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licenses(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLicensesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.licenses>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licenses>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.licenses>['put']>[0]
          options?: Parameters<ReturnType<typeof client.licenses>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLicensesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLicensesIdMutationKey() {
  return ['licenses', '/licenses/{id}', 'DELETE'] as const
}

export function getDeleteLicensesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licenses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.licenses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.licenses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.licenses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.licenses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLicensesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.licenses(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLicensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.licenses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.licenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.licenses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.licenses>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.licenses>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLicensesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLocationsMetrosQueryKey() {
  return ['locations', '/locations/metros'] as const
}

export function getLocationsMetrosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.locations.metros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.metros.get>>['error'], null>,
>(options?: Parameters<typeof client.locations.metros.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.locations.metros.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsMetrosQueryKey>
  >({
    queryKey: getLocationsMetrosQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations.metros.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLocationsMetros<
  TData = Extract<Awaited<ReturnType<typeof client.locations.metros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.metros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locations.metros.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocationsMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.metros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocationsMetrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocationsMetros<
  TData = Extract<Awaited<ReturnType<typeof client.locations.metros.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.locations.metros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.locations.metros.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLocationsMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.locations.metros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocationsMetrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLocationsMetrosIdQueryKey(
  params: Parameters<typeof client.locations.metros>[0],
) {
  return ['locations', '/locations/metros/{id}', params] as const
}

export function getLocationsMetrosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.metros>[0],
  options?: Parameters<ReturnType<typeof client.locations.metros>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLocationsMetrosIdQueryKey>
  >({
    queryKey: getLocationsMetrosIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.locations
        .metros(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLocationsMetrosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.metros>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocationsMetrosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locations.metros>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLocationsMetrosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLocationsMetrosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.locations.metros>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.locations.metros>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLocationsMetrosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.locations.metros>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLocationsMetrosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketSpotPricesQueryKey(
  options?: Parameters<typeof client.market.spot.prices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market', '/market/spot/prices', keyArgs] as const
}

export function getMarketSpotPricesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market.spot.prices.get>>['error'], null>,
>(options?: Parameters<typeof client.market.spot.prices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.market.spot.prices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMarketSpotPricesQueryKey>
  >({
    queryKey: getMarketSpotPricesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.market.spot.prices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketSpotPrices<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market.spot.prices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.market.spot.prices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketSpotPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market.spot.prices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketSpotPricesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketSpotPrices<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market.spot.prices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.market.spot.prices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMarketSpotPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market.spot.prices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketSpotPricesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketSpotPricesHistoryQueryKey(
  options: Parameters<typeof client.market.spot.prices.history.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market', '/market/spot/prices/history', keyArgs] as const
}

export function getMarketSpotPricesHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.market.spot.prices.history.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.market.spot.prices.history.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.market.spot.prices.history.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketSpotPricesHistoryQueryKey>
  >({
    queryKey: getMarketSpotPricesHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.market.spot.prices.history.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketSpotPricesHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.market.spot.prices.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.market.spot.prices.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketSpotPricesHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.market.spot.prices.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMarketSpotPricesHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketSpotPricesHistory<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.history.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.market.spot.prices.history.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.market.spot.prices.history.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketSpotPricesHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.market.spot.prices.history.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMarketSpotPricesHistoryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMarketSpotPricesMetrosQueryKey(
  options?: Parameters<typeof client.market.spot.prices.metros.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['market', '/market/spot/prices/metros', keyArgs] as const
}

export function getMarketSpotPricesMetrosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>['error'], null>,
>(options?: Parameters<typeof client.market.spot.prices.metros.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketSpotPricesMetrosQueryKey>
  >({
    queryKey: getMarketSpotPricesMetrosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.market.spot.prices.metros.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMarketSpotPricesMetros<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketSpotPricesMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market.spot.prices.metros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMarketSpotPricesMetrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMarketSpotPricesMetros<
  TData = Extract<
    Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.market.spot.prices.metros.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMarketSpotPricesMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.market.spot.prices.metros.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMarketSpotPricesMetrosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMembershipsIdQueryKey(
  params: Parameters<typeof client.memberships>[0],
  options?: Parameters<ReturnType<typeof client.memberships>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['memberships', '/memberships/{id}', params, keyArgs] as const
}

export function getMembershipsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: Parameters<ReturnType<typeof client.memberships>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMembershipsIdQueryKey>
  >({
    queryKey: getMembershipsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .memberships(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMembershipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembershipsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMembershipsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMembershipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.memberships>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMembershipsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.memberships>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMembershipsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutMembershipsIdMutationKey() {
  return ['memberships', '/memberships/{id}', 'PUT'] as const
}

export function getPutMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
      options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memberships(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.memberships>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.memberships>['put']>[0]
          options?: Parameters<ReturnType<typeof client.memberships>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMembershipsIdMutationKey() {
  return ['memberships', '/memberships/{id}', 'DELETE'] as const
}

export function getDeleteMembershipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.memberships>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMembershipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.memberships(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMembershipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.memberships>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.memberships>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.memberships>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.memberships>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMembershipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetalGatewaysIdQueryKey(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metal-gateways', '/metal-gateways/{id}', params, keyArgs] as const
}

export function getMetalGatewaysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetalGatewaysIdQueryKey>
  >({
    queryKey: getMetalGatewaysIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metal-gateways'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetalGatewaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetalGatewaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetalGatewaysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetalGatewaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetalGatewaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetalGatewaysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteMetalGatewaysIdMutationKey() {
  return ['metal-gateways', '/metal-gateways/{id}', 'DELETE'] as const
}

export function getDeleteMetalGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['metal-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['metal-gateways']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMetalGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metal-gateways'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMetalGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['metal-gateways']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMetalGatewaysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetalGatewaysIdBgpDynamicNeighborsQueryKey(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metal-gateways', '/metal-gateways/{id}/bgp-dynamic-neighbors', params, keyArgs] as const
}

export function getMetalGatewaysIdBgpDynamicNeighborsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetalGatewaysIdBgpDynamicNeighborsQueryKey>
  >({
    queryKey: getMetalGatewaysIdBgpDynamicNeighborsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metal-gateways'](params)['bgp-dynamic-neighbors'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetalGatewaysIdBgpDynamicNeighbors<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetalGatewaysIdBgpDynamicNeighborsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetalGatewaysIdBgpDynamicNeighborsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetalGatewaysIdBgpDynamicNeighbors<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetalGatewaysIdBgpDynamicNeighborsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetalGatewaysIdBgpDynamicNeighborsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMetalGatewaysIdBgpDynamicNeighborsMutationKey() {
  return ['metal-gateways', '/metal-gateways/{id}/bgp-dynamic-neighbors', 'POST'] as const
}

export function getPostMetalGatewaysIdBgpDynamicNeighborsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['metal-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetalGatewaysIdBgpDynamicNeighborsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metal-gateways'](params)['bgp-dynamic-neighbors'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostMetalGatewaysIdBgpDynamicNeighbors<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['metal-gateways']>['bgp-dynamic-neighbors']['post']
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
  const mutationDefaults = getPostMetalGatewaysIdBgpDynamicNeighborsMutationOptions<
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

export function getMetalGatewaysIdIpsQueryKey(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metal-gateways', '/metal-gateways/{id}/ips', params, keyArgs] as const
}

export function getMetalGatewaysIdIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetalGatewaysIdIpsQueryKey>
  >({
    queryKey: getMetalGatewaysIdIpsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['metal-gateways'](params).ips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetalGatewaysIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetalGatewaysIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetalGatewaysIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetalGatewaysIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetalGatewaysIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetalGatewaysIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMetalGatewaysIdIpsMutationKey() {
  return ['metal-gateways', '/metal-gateways/{id}/ips', 'POST'] as const
}

export function getPostMetalGatewaysIdIpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['metal-gateways']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetalGatewaysIdIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['metal-gateways'](params).ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetalGatewaysIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['metal-gateways']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['metal-gateways']>['ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetalGatewaysIdIpsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOperatingSystemVersionsQueryKey() {
  return ['operating-system-versions', '/operating-system-versions'] as const
}

export function getOperatingSystemVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['operating-system-versions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperatingSystemVersionsQueryKey>
  >({
    queryKey: getOperatingSystemVersionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['operating-system-versions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperatingSystemVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatingSystemVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['operating-system-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperatingSystemVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperatingSystemVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['operating-system-versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatingSystemVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['operating-system-versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperatingSystemVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOperatingSystemsQueryKey() {
  return ['operating-systems', '/operating-systems'] as const
}

export function getOperatingSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operating-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operating-systems']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['operating-systems']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['operating-systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperatingSystemsQueryKey>
  >({
    queryKey: getOperatingSystemsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['operating-systems'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operating-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operating-systems']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['operating-systems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatingSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['operating-systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperatingSystemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['operating-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['operating-systems']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['operating-systems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatingSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['operating-systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperatingSystemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationsQueryKey(options?: Parameters<typeof client.organizations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations', keyArgs] as const
}

export function getOrganizationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: Parameters<typeof client.organizations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsQueryKey>
  >({
    queryKey: getOrganizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizations<
  TData = Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationsMutationKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function getPostOrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options?: Parameters<typeof client.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organizations.post>[0]
          options?: Parameters<typeof client.organizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsIdQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}', params, keyArgs] as const
}

export function getOrganizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdQueryKey>
  >({
    queryKey: getOrganizationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutOrganizationsIdMutationKey() {
  return ['organizations', '/organizations/{id}', 'PUT'] as const
}

export function getPutOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOrganizationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOrganizationsIdMutationKey() {
  return ['organizations', '/organizations/{id}', 'DELETE'] as const
}

export function getDeleteOrganizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.organizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOrganizationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationsIdCapacityQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/capacity', params] as const
}

export function getOrganizationsIdCapacityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['capacity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdCapacityQueryKey>
  >({
    queryKey: getOrganizationsIdCapacityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .capacity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdCapacity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdCapacityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdCapacity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdCapacityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['capacity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdCapacityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdCapacityMetrosQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/capacity/metros', params] as const
}

export function getOrganizationsIdCapacityMetrosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['capacity']['metros']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdCapacityMetrosQueryKey>
  >({
    queryKey: getOrganizationsIdCapacityMetrosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .capacity.metros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdCapacityMetros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdCapacityMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['capacity']['metros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdCapacityMetrosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdCapacityMetros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['capacity']['metros']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdCapacityMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['capacity']['metros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdCapacityMetrosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdCustomdataQueryKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{id}/customdata', params] as const
}

export function getOrganizationsIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['customdata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdCustomdataQueryKey>
  >({
    queryKey: getOrganizationsIdCustomdataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdCustomdataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdCustomdataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdDevicesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/devices', params, keyArgs] as const
}

export function getOrganizationsIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdDevicesQueryKey>
  >({
    queryKey: getOrganizationsIdDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdEventsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/events', params, keyArgs] as const
}

export function getOrganizationsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdEventsQueryKey>
  >({
    queryKey: getOrganizationsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdFacilitiesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['facilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/facilities', params, keyArgs] as const
}

export function getOrganizationsIdFacilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['facilities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdFacilitiesQueryKey>
  >({
    queryKey: getOrganizationsIdFacilitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .facilities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdFacilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['facilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdFacilitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdFacilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['facilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['facilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdFacilitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdFirmwareSetsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['firmware-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/firmware-sets', params, keyArgs] as const
}

export function getOrganizationsIdFirmwareSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['firmware-sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdFirmwareSetsQueryKey>
  >({
    queryKey: getOrganizationsIdFirmwareSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['firmware-sets'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdFirmwareSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdFirmwareSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['firmware-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdFirmwareSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdFirmwareSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['firmware-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdFirmwareSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['firmware-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdFirmwareSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdInvitationsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/invitations', params, keyArgs] as const
}

export function getOrganizationsIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdInvitationsQueryKey>
  >({
    queryKey: getOrganizationsIdInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsIdInvitationsMutationKey() {
  return ['organizations', '/organizations/{id}/invitations', 'POST'] as const
}

export function getPostOrganizationsIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invitations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['invitations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsIdInvitationsMutationOptions<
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

export function getOrganizationsIdInvoicesQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invoices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/invoices', params, keyArgs] as const
}

export function getOrganizationsIdInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdInvoicesQueryKey>
  >({
    queryKey: getOrganizationsIdInvoicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdOperatingSystemsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['operating-systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/operating-systems', params, keyArgs] as const
}

export function getOrganizationsIdOperatingSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['operating-systems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdOperatingSystemsQueryKey>
  >({
    queryKey: getOrganizationsIdOperatingSystemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['operating-systems'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOperatingSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['operating-systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdOperatingSystemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['operating-systems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdOperatingSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['operating-systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdOperatingSystemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdPaymentMethodsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['payment-methods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/payment-methods', params, keyArgs] as const
}

export function getOrganizationsIdPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['payment-methods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdPaymentMethodsQueryKey>
  >({
    queryKey: getOrganizationsIdPaymentMethodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        ['payment-methods'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdPaymentMethodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['payment-methods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdPaymentMethodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsIdPaymentMethodsMutationKey() {
  return ['organizations', '/organizations/{id}/payment-methods', 'POST'] as const
}

export function getPostOrganizationsIdPaymentMethodsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['payment-methods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['payment-methods']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['payment-methods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdPaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(params)
        ['payment-methods'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsIdPaymentMethods<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['payment-methods']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['payment-methods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['payment-methods']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.organizations>['payment-methods']['post']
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
  const mutationDefaults = getPostOrganizationsIdPaymentMethodsMutationOptions<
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

export function getOrganizationsIdPlansQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/plans', params, keyArgs] as const
}

export function getOrganizationsIdPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdPlansQueryKey>
  >({
    queryKey: getOrganizationsIdPlansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdPlansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdPlansQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsIdProjectsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/projects', params, keyArgs] as const
}

export function getOrganizationsIdProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdProjectsQueryKey>
  >({
    queryKey: getOrganizationsIdProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsIdProjectsMutationKey() {
  return ['organizations', '/organizations/{id}/projects', 'POST'] as const
}

export function getPostOrganizationsIdProjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsIdProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsIdProjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['projects']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['projects']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsIdProjectsMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsIdTransfersQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{id}/transfers', params, keyArgs] as const
}

export function getOrganizationsIdTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['transfers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsIdTransfersQueryKey>
  >({
    queryKey: getOrganizationsIdTransfersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .transfers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsIdTransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsIdTransfersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsIdTransfers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['transfers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsIdTransfersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['transfers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsIdTransfersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrganizationsOrganizationIdConnectionsQueryKey(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{organization_id}/connections', params, keyArgs] as const
}

export function getOrganizationsOrganizationIdConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrganizationIdConnectionsQueryKey>
  >({
    queryKey: getOrganizationsOrganizationIdConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationsOrganizationIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOrganizationsOrganizationIdConnectionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrganizationIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrganizationIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrganizationIdConnectionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOrganizationsOrganizationIdConnectionsMutationKey() {
  return ['organizations', '/organizations/{organization_id}/connections', 'POST'] as const
}

export function getPostOrganizationsOrganizationIdConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.organizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['connections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrganizationIdConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(params).connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrganizationIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['connections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organizations>['connections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.organizations>['connections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationsOrganizationIdConnectionsMutationOptions<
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

export function getPaymentMethodsIdQueryKey(
  params: Parameters<(typeof client)['payment-methods']>[0],
  options?: Parameters<ReturnType<(typeof client)['payment-methods']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['payment-methods', '/payment-methods/{id}', params, keyArgs] as const
}

export function getPaymentMethodsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['payment-methods']>[0],
  options?: Parameters<ReturnType<(typeof client)['payment-methods']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentMethodsIdQueryKey>
  >({
    queryKey: getPaymentMethodsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['payment-methods'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentMethodsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['payment-methods']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['payment-methods']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentMethodsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentMethodsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['payment-methods']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentMethodsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['payment-methods']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentMethodsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPaymentMethodsIdMutationKey() {
  return ['payment-methods', '/payment-methods/{id}', 'PUT'] as const
}

export function getPutPaymentMethodsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['payment-methods']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-methods']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaymentMethodsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-methods'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaymentMethodsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['payment-methods']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['payment-methods']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['payment-methods']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPaymentMethodsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePaymentMethodsIdMutationKey() {
  return ['payment-methods', '/payment-methods/{id}', 'DELETE'] as const
}

export function getDeletePaymentMethodsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['payment-methods']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['payment-methods']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentMethodsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['payment-methods'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentMethodsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['payment-methods']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['payment-methods']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['payment-methods']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['payment-methods']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePaymentMethodsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPlansQueryKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function getPlansQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPlansQueryKey>
  >({
    queryKey: getPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlans<
  TData = Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plans.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPlansQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPortsIdQueryKey(
  params: Parameters<typeof client.ports>[0],
  options?: Parameters<ReturnType<typeof client.ports>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ports', '/ports/{id}', params, keyArgs] as const
}

export function getPortsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ports>[0],
  options?: Parameters<ReturnType<typeof client.ports>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPortsIdQueryKey>
  >({
    queryKey: getPortsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ports(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPortsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePortsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPortsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPortsIdAssignMutationKey() {
  return ['ports', '/ports/{id}/assign', 'POST'] as const
}

export function getPostPortsIdAssignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['assign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ports>['assign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['assign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdAssignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params).assign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdAssign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['assign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['assign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ports>['assign']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['assign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdAssignMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortsIdBondMutationKey() {
  return ['ports', '/ports/{id}/bond', 'POST'] as const
}

export function getPostPortsIdBondMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['bond']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['bond']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ports>['bond']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['bond']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdBondMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params).bond.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdBond<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['bond']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['bond']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ports>['bond']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['bond']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdBondMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortsIdConvertLayer2MutationKey() {
  return ['ports', '/ports/{id}/convert/layer-2', 'POST'] as const
}

export function getPostPortsIdConvertLayer2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ports>['convert']['layer-2']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['convert']['layer-2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdConvertLayer2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params).convert['layer-2'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdConvertLayer2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-2']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ports>['convert']['layer-2']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['convert']['layer-2']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdConvertLayer2MutationOptions<TError, TOnMutateResult>(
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

export function getPostPortsIdConvertLayer3MutationKey() {
  return ['ports', '/ports/{id}/convert/layer-3', 'POST'] as const
}

export function getPostPortsIdConvertLayer3MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-3']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-3']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ports>['convert']['layer-3']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['convert']['layer-3']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdConvertLayer3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params).convert['layer-3'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdConvertLayer3<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-3']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['convert']['layer-3']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ports>['convert']['layer-3']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['convert']['layer-3']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdConvertLayer3MutationOptions<TError, TOnMutateResult>(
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

export function getPostPortsIdDisbondMutationKey() {
  return ['ports', '/ports/{id}/disbond', 'POST'] as const
}

export function getPostPortsIdDisbondMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['disbond']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['disbond']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ports>['disbond']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['disbond']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdDisbondMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params).disbond.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdDisbond<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['disbond']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['disbond']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ports>['disbond']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['disbond']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdDisbondMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPortsIdNativeVlanMutationKey() {
  return ['ports', '/ports/{id}/native-vlan', 'POST'] as const
}

export function getPostPortsIdNativeVlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ports>['native-vlan']['post']>[0]
      options: Parameters<ReturnType<typeof client.ports>['native-vlan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdNativeVlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params)['native-vlan'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdNativeVlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ports>['native-vlan']['post']>[0]
          options: Parameters<ReturnType<typeof client.ports>['native-vlan']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdNativeVlanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePortsIdNativeVlanMutationKey() {
  return ['ports', '/ports/{id}/native-vlan', 'DELETE'] as const
}

export function getDeletePortsIdNativeVlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ports>['native-vlan']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['native-vlan']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePortsIdNativeVlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params)['native-vlan'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePortsIdNativeVlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['native-vlan']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ports>['native-vlan']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['native-vlan']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePortsIdNativeVlanMutationOptions<TError, TOnMutateResult>(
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

export function getPostPortsIdUnassignMutationKey() {
  return ['ports', '/ports/{id}/unassign', 'POST'] as const
}

export function getPostPortsIdUnassignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['unassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['unassign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ports>['unassign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ports>['unassign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdUnassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ports(params).unassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdUnassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['unassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['unassign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ports>['unassign']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ports>['unassign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPortsIdUnassignMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPortsIdVlanAssignmentsQueryKey(
  params: Parameters<typeof client.ports>[0],
  options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ports', '/ports/{id}/vlan-assignments', params, keyArgs] as const
}

export function getPortsIdVlanAssignmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortsIdVlanAssignmentsQueryKey>
  >({
    queryKey: getPortsIdVlanAssignmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ports(params)
        ['vlan-assignments'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortsIdVlanAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortsIdVlanAssignmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortsIdVlanAssignments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortsIdVlanAssignmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortsIdVlanAssignmentsAssignmentIdQueryKey(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ports',
    '/ports/{id}/vlan-assignments/{assignment_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getPortsIdVlanAssignmentsAssignmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortsIdVlanAssignmentsAssignmentIdQueryKey>
  >({
    queryKey: getPortsIdVlanAssignmentsAssignmentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ports(params)
        ['vlan-assignments'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortsIdVlanAssignmentsAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortsIdVlanAssignmentsAssignmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortsIdVlanAssignmentsAssignmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsAssignmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortsIdVlanAssignmentsAssignmentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPortsIdVlanAssignmentsBatchesQueryKey(
  params: Parameters<typeof client.ports>[0],
) {
  return ['ports', '/ports/{id}/vlan-assignments/batches', params] as const
}

export function getPortsIdVlanAssignmentsBatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortsIdVlanAssignmentsBatchesQueryKey>
  >({
    queryKey: getPortsIdVlanAssignmentsBatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ports(params)
        ['vlan-assignments'].batches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortsIdVlanAssignmentsBatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortsIdVlanAssignmentsBatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortsIdVlanAssignmentsBatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortsIdVlanAssignmentsBatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPortsIdVlanAssignmentsBatchesMutationKey() {
  return ['ports', '/ports/{id}/vlan-assignments/batches', 'POST'] as const
}

export function getPostPortsIdVlanAssignmentsBatchesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ports>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPortsIdVlanAssignmentsBatchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ports(params)
        ['vlan-assignments'].batches.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPortsIdVlanAssignmentsBatches<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ports>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.ports>['vlan-assignments']['batches']['post']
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
  const mutationDefaults = getPostPortsIdVlanAssignmentsBatchesMutationOptions<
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

export function getPortsIdVlanAssignmentsBatchesBatchIdQueryKey(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ports',
    '/ports/{id}/vlan-assignments/batches/{batch_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getPortsIdVlanAssignmentsBatchesBatchIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPortsIdVlanAssignmentsBatchesBatchIdQueryKey>
  >({
    queryKey: getPortsIdVlanAssignmentsBatchesBatchIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ports(params)
        ['vlan-assignments'].batches(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePortsIdVlanAssignmentsBatchesBatchId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsBatchesBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPortsIdVlanAssignmentsBatchesBatchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePortsIdVlanAssignmentsBatchesBatchId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ports>[0],
  params2: Parameters<ReturnType<typeof client.ports>['vlan-assignments']['batches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPortsIdVlanAssignmentsBatchesBatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ports>['vlan-assignments']['batches']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPortsIdVlanAssignmentsBatchesBatchIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}', params, keyArgs] as const
}

export function getProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdQueryKey>
  >({
    queryKey: getProjectsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'PUT'] as const
}

export function getPutProjectsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'DELETE'] as const
}

export function getDeleteProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdApiKeysQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/api-keys', params, keyArgs] as const
}

export function getProjectsIdApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['api-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdApiKeysQueryKey>
  >({
    queryKey: getProjectsIdApiKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['api-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdApiKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdApiKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdApiKeysMutationKey() {
  return ['projects', '/projects/{id}/api-keys', 'POST'] as const
}

export function getPostProjectsIdApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['api-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['api-keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdApiKeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdBatchesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['batches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/batches', params, keyArgs] as const
}

export function getProjectsIdBatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['batches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdBatchesQueryKey>
  >({
    queryKey: getProjectsIdBatchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .batches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdBatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['batches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdBatchesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdBatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['batches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdBatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['batches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdBatchesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdBgpConfigQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['bgp-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/bgp-config', params, keyArgs] as const
}

export function getProjectsIdBgpConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['bgp-config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdBgpConfigQueryKey>
  >({
    queryKey: getProjectsIdBgpConfigQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['bgp-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdBgpConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdBgpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['bgp-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdBgpConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdBgpConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdBgpConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['bgp-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdBgpConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdBgpConfigsMutationKey() {
  return ['projects', '/projects/{id}/bgp-configs', 'POST'] as const
}

export function getPostProjectsIdBgpConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['bgp-configs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['bgp-configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdBgpConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['bgp-configs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdBgpConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['bgp-configs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['bgp-configs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['bgp-configs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdBgpConfigsMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsIdBgpSessionsQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/bgp/sessions', params] as const
}

export function getProjectsIdBgpSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['bgp']['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdBgpSessionsQueryKey>
  >({
    queryKey: getProjectsIdBgpSessionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .bgp.sessions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdBgpSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdBgpSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['bgp']['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdBgpSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdBgpSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['bgp']['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdBgpSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['bgp']['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdBgpSessionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdCustomdataQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/customdata', params] as const
}

export function getProjectsIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['customdata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdCustomdataQueryKey>
  >({
    queryKey: getProjectsIdCustomdataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdCustomdataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdCustomdataQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdDevicesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/devices', params, keyArgs] as const
}

export function getProjectsIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdDevicesQueryKey>
  >({
    queryKey: getProjectsIdDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdDevicesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdDevicesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdDevicesMutationKey() {
  return ['projects', '/projects/{id}/devices', 'POST'] as const
}

export function getPostProjectsIdDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['devices']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['devices']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['devices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdDevicesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdDevicesBatchMutationKey() {
  return ['projects', '/projects/{id}/devices/batch', 'POST'] as const
}

export function getPostProjectsIdDevicesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['devices']['batch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['devices']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdDevicesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).devices.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdDevicesBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['devices']['batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['devices']['batch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['devices']['batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdDevicesBatchMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsIdEventsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/events', params, keyArgs] as const
}

export function getProjectsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdEventsQueryKey>
  >({
    queryKey: getProjectsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdFacilitiesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['facilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/facilities', params, keyArgs] as const
}

export function getProjectsIdFacilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['facilities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdFacilitiesQueryKey>
  >({
    queryKey: getProjectsIdFacilitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .facilities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdFacilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['facilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdFacilitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdFacilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['facilities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdFacilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['facilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdFacilitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdFirmwareSetsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['firmware-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/firmware-sets', params, keyArgs] as const
}

export function getProjectsIdFirmwareSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['firmware-sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdFirmwareSetsQueryKey>
  >({
    queryKey: getProjectsIdFirmwareSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['firmware-sets'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdFirmwareSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdFirmwareSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['firmware-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdFirmwareSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdFirmwareSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['firmware-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdFirmwareSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['firmware-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdFirmwareSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdGlobalBgpRangesQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{id}/global-bgp-ranges', params] as const
}

export function getProjectsIdGlobalBgpRangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdGlobalBgpRangesQueryKey>
  >({
    queryKey: getProjectsIdGlobalBgpRangesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['global-bgp-ranges'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdGlobalBgpRanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdGlobalBgpRangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdGlobalBgpRangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdGlobalBgpRanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdGlobalBgpRangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['global-bgp-ranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdGlobalBgpRangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdHardwareReservationsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hardware-reservations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/hardware-reservations', params, keyArgs] as const
}

export function getProjectsIdHardwareReservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['hardware-reservations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdHardwareReservationsQueryKey>
  >({
    queryKey: getProjectsIdHardwareReservationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['hardware-reservations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdHardwareReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdHardwareReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['hardware-reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdHardwareReservationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdHardwareReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['hardware-reservations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdHardwareReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['hardware-reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdHardwareReservationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdIpsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/ips', params, keyArgs] as const
}

export function getProjectsIdIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdIpsQueryKey>
  >({
    queryKey: getProjectsIdIpsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .ips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdIpsMutationKey() {
  return ['projects', '/projects/{id}/ips', 'POST'] as const
}

export function getPostProjectsIdIpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['ips']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['ips']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdIpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).ips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdIps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['ips']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['ips']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['ips']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdIpsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdLicensesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['licenses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/licenses', params, keyArgs] as const
}

export function getProjectsIdLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['licenses']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdLicensesQueryKey>
  >({
    queryKey: getProjectsIdLicensesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .licenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdLicensesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdLicenses<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['licenses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdLicensesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdLicensesMutationKey() {
  return ['projects', '/projects/{id}/licenses', 'POST'] as const
}

export function getPostProjectsIdLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['licenses']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['licenses']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdLicenses<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['licenses']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['licenses']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['licenses']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdLicensesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdPlansQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['plans']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/plans', params, keyArgs] as const
}

export function getProjectsIdPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['plans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdPlansQueryKey>
  >({
    queryKey: getProjectsIdPlansQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .plans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdPlansQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdPlans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['plans']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdPlansQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['plans']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdPlansQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdSpotMarketRequestsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{id}/spot-market-requests', params] as const
}

export function getProjectsIdSpotMarketRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['spot-market-requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdSpotMarketRequestsQueryKey>
  >({
    queryKey: getProjectsIdSpotMarketRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['spot-market-requests'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdSpotMarketRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdSpotMarketRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['spot-market-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdSpotMarketRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdSpotMarketRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdSpotMarketRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['spot-market-requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdSpotMarketRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdSpotMarketRequestsMutationKey() {
  return ['projects', '/projects/{id}/spot-market-requests', 'POST'] as const
}

export function getPostProjectsIdSpotMarketRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['spot-market-requests']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['spot-market-requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdSpotMarketRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        ['spot-market-requests'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdSpotMarketRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['spot-market-requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['spot-market-requests']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['spot-market-requests']['post']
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
  const mutationDefaults = getPostProjectsIdSpotMarketRequestsMutationOptions<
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

export function getProjectsIdSshKeysQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['ssh-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/ssh-keys', params, keyArgs] as const
}

export function getProjectsIdSshKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['ssh-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdSshKeysQueryKey>
  >({
    queryKey: getProjectsIdSshKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['ssh-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdSshKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdSshKeysQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdSshKeysMutationKey() {
  return ['projects', '/projects/{id}/ssh-keys', 'POST'] as const
}

export function getPostProjectsIdSshKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['ssh-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['ssh-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdSshKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['ssh-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['ssh-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['ssh-keys']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['ssh-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdSshKeysMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdTransfersMutationKey() {
  return ['projects', '/projects/{id}/transfers', 'POST'] as const
}

export function getPostProjectsIdTransfersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['transfers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['transfers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['transfers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdTransfers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['transfers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['transfers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['transfers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['transfers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdTransfersMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsIdUsagesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['usages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/usages', params, keyArgs] as const
}

export function getProjectsIdUsagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['usages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdUsagesQueryKey>
  >({
    queryKey: getProjectsIdUsagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .usages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdUsagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['usages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['usages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdUsagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdVirtualNetworksQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['virtual-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/virtual-networks', params, keyArgs] as const
}

export function getProjectsIdVirtualNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['virtual-networks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdVirtualNetworksQueryKey>
  >({
    queryKey: getProjectsIdVirtualNetworksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['virtual-networks'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdVirtualNetworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdVirtualNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['virtual-networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdVirtualNetworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdVirtualNetworks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdVirtualNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['virtual-networks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdVirtualNetworksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdVirtualNetworksMutationKey() {
  return ['projects', '/projects/{id}/virtual-networks', 'POST'] as const
}

export function getPostProjectsIdVirtualNetworksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['virtual-networks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['virtual-networks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdVirtualNetworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['virtual-networks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdVirtualNetworks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['virtual-networks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['virtual-networks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['virtual-networks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdVirtualNetworksMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsIdVrfsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['vrfs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/vrfs', params, keyArgs] as const
}

export function getProjectsIdVrfsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['vrfs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdVrfsQueryKey>
  >({
    queryKey: getProjectsIdVrfsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .vrfs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdVrfs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdVrfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['vrfs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdVrfsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdVrfs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdVrfsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['vrfs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdVrfsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdVrfsMutationKey() {
  return ['projects', '/projects/{id}/vrfs', 'POST'] as const
}

export function getPostProjectsIdVrfsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['vrfs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['vrfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdVrfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).vrfs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdVrfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['vrfs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['vrfs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['vrfs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdVrfsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdConnectionsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/connections', params, keyArgs] as const
}

export function getProjectsProjectIdConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdConnectionsQueryKey>
  >({
    queryKey: getProjectsProjectIdConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdConnectionsMutationKey() {
  return ['projects', '/projects/{project_id}/connections', 'POST'] as const
}

export function getPostProjectsProjectIdConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['connections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['connections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['connections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['connections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdConnectionsMutationOptions<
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

export function getProjectsProjectIdInvitationsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/invitations', params, keyArgs] as const
}

export function getProjectsProjectIdInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['invitations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdInvitationsQueryKey>
  >({
    queryKey: getProjectsProjectIdInvitationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .invitations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdInvitations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invitations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdInvitationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdInvitationsMutationKey() {
  return ['projects', '/projects/{project_id}/invitations', 'POST'] as const
}

export function getPostProjectsProjectIdInvitationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['invitations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['invitations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).invitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdInvitations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invitations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['invitations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['invitations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdInvitationsMutationOptions<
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

export function getProjectsProjectIdIpsIdCustomdataQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['ips']>[0],
) {
  return ['projects', '/projects/{project_id}/ips/{id}/customdata', params, params2] as const
}

export function getProjectsProjectIdIpsIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['ips']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIpsIdCustomdataQueryKey>
  >({
    queryKey: getProjectsProjectIdIpsIdCustomdataQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .ips(params2)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIpsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['ips']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIpsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIpsIdCustomdataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIpsIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['ips']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIpsIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['ips']>['customdata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIpsIdCustomdataQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdMembershipsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/memberships', params, keyArgs] as const
}

export function getProjectsProjectIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdMembershipsQueryKey>
  >({
    queryKey: getProjectsProjectIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['memberships']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdMetalGatewaysQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['metal-gateways']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/metal-gateways', params, keyArgs] as const
}

export function getProjectsProjectIdMetalGatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['metal-gateways']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdMetalGatewaysQueryKey>
  >({
    queryKey: getProjectsProjectIdMetalGatewaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['metal-gateways'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdMetalGateways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdMetalGatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['metal-gateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdMetalGatewaysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdMetalGateways<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdMetalGatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['metal-gateways']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdMetalGatewaysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdMetalGatewaysMutationKey() {
  return ['projects', '/projects/{project_id}/metal-gateways', 'POST'] as const
}

export function getPostProjectsProjectIdMetalGatewaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['metal-gateways']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['metal-gateways']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdMetalGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['metal-gateways'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdMetalGateways<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['metal-gateways']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['metal-gateways']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['metal-gateways']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdMetalGatewaysMutationOptions<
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

export function getProjectsProjectIdSelfServiceReservationsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.projects>['self-service']['reservations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{project_id}/self-service/reservations', params, keyArgs] as const
}

export function getProjectsProjectIdSelfServiceReservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.projects>['self-service']['reservations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdSelfServiceReservationsQueryKey>
  >({
    queryKey: getProjectsProjectIdSelfServiceReservationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['self-service'].reservations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdSelfServiceReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdSelfServiceReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.projects>['self-service']['reservations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdSelfServiceReservationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdSelfServiceReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdSelfServiceReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.projects>['self-service']['reservations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdSelfServiceReservationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdSelfServiceReservationsMutationKey() {
  return ['projects', '/projects/{project_id}/self-service/reservations', 'POST'] as const
}

export function getPostProjectsProjectIdSelfServiceReservationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.projects>['self-service']['reservations']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.projects>['self-service']['reservations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdSelfServiceReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        ['self-service'].reservations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdSelfServiceReservations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.projects>['self-service']['reservations']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['self-service']['reservations']['post']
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
  const mutationDefaults = getPostProjectsProjectIdSelfServiceReservationsMutationOptions<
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

export function getProjectsProjectIdSelfServiceReservationsIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['self-service']['reservations']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/self-service/reservations/{id}',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdSelfServiceReservationsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['self-service']['reservations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdSelfServiceReservationsIdQueryKey>
  >({
    queryKey: getProjectsProjectIdSelfServiceReservationsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['self-service'].reservations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdSelfServiceReservationsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['self-service']['reservations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdSelfServiceReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdSelfServiceReservationsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdSelfServiceReservationsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['self-service']['reservations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdSelfServiceReservationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['self-service']['reservations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdSelfServiceReservationsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostResetPasswordMutationKey() {
  return ['reset-password', '/reset-password', 'POST'] as const
}

export function getPostResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['reset-password']['post']>[0]
      options: Parameters<(typeof client)['reset-password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reset-password'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResetPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reset-password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['reset-password']['post']>[0]
          options: Parameters<(typeof client)['reset-password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteResetPasswordMutationKey() {
  return ['reset-password', '/reset-password', 'DELETE'] as const
}

export function getDeleteResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['reset-password']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['reset-password']['delete']>[0]
      options?: Parameters<(typeof client)['reset-password']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['reset-password'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteResetPassword<
  TError = Exclude<Awaited<ReturnType<(typeof client)['reset-password']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['reset-password']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['reset-password']['delete']>[0]
          options?: Parameters<(typeof client)['reset-password']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoutesIdQueryKey(
  params: Parameters<typeof client.routes>[0],
  options?: Parameters<ReturnType<typeof client.routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['routes', '/routes/{id}', params, keyArgs] as const
}

export function getRoutesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.routes>[0],
  options?: Parameters<ReturnType<typeof client.routes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRoutesIdQueryKey>
  >({
    queryKey: getRoutesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .routes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRoutesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoutesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoutesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoutesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRoutesIdMutationKey() {
  return ['routes', '/routes/{id}', 'PUT'] as const
}

export function getPutRoutesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.routes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.routes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRoutesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRoutesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.routes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.routes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRoutesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRoutesIdMutationKey() {
  return ['routes', '/routes/{id}', 'DELETE'] as const
}

export function getDeleteRoutesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.routes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.routes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.routes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRoutesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.routes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRoutesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.routes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.routes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRoutesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRoutesIdEventsQueryKey(
  params: Parameters<typeof client.routes>[0],
  options?: Parameters<ReturnType<typeof client.routes>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['routes', '/routes/{id}/events', params, keyArgs] as const
}

export function getRoutesIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes>[0],
  options?: Parameters<ReturnType<typeof client.routes>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutesIdEventsQueryKey>
  >({
    queryKey: getRoutesIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .routes(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRoutesIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRoutesIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRoutesIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.routes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.routes>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutesIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.routes>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRoutesIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSpotMarketRequestsIdQueryKey(
  params: Parameters<(typeof client)['spot-market-requests']>[0],
  options?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spot-market-requests', '/spot-market-requests/{id}', params, keyArgs] as const
}

export function getSpotMarketRequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['spot-market-requests']>[0],
  options?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpotMarketRequestsIdQueryKey>
  >({
    queryKey: getSpotMarketRequestsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['spot-market-requests'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSpotMarketRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['spot-market-requests']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpotMarketRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSpotMarketRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSpotMarketRequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['spot-market-requests']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSpotMarketRequestsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSpotMarketRequestsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteSpotMarketRequestsIdMutationKey() {
  return ['spot-market-requests', '/spot-market-requests/{id}', 'DELETE'] as const
}

export function getDeleteSpotMarketRequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['spot-market-requests']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpotMarketRequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['spot-market-requests'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSpotMarketRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['spot-market-requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['spot-market-requests']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['spot-market-requests']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpotMarketRequestsIdMutationOptions<TError, TOnMutateResult>(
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

export function getSshKeysQueryKey(options?: Parameters<(typeof client)['ssh-keys']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ssh-keys', '/ssh-keys', keyArgs] as const
}

export function getSshKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['ssh-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSshKeysQueryKey>
  >({
    queryKey: getSshKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ssh-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSshKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSshKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSshKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ssh-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSshKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSshKeysMutationKey() {
  return ['ssh-keys', '/ssh-keys', 'POST'] as const
}

export function getPostSshKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['ssh-keys']['post']>[0]
      options?: Parameters<(typeof client)['ssh-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSshKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSshKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['ssh-keys']['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['ssh-keys']['post']>[0]
          options?: Parameters<(typeof client)['ssh-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSshKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSshKeysIdQueryKey(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ssh-keys', '/ssh-keys/{id}', params, keyArgs] as const
}

export function getSshKeysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSshKeysIdQueryKey>
  >({
    queryKey: getSshKeysIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ssh-keys'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSshKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSshKeysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSshKeysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSshKeysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSshKeysIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSshKeysIdMutationKey() {
  return ['ssh-keys', '/ssh-keys/{id}', 'PUT'] as const
}

export function getPutSshKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['ssh-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['ssh-keys']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSshKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-keys'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSshKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['ssh-keys']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSshKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSshKeysIdMutationKey() {
  return ['ssh-keys', '/ssh-keys/{id}', 'DELETE'] as const
}

export function getDeleteSshKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['ssh-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSshKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['ssh-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSshKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['ssh-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['ssh-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['ssh-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSshKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSupportRequestsMutationKey() {
  return ['support-requests', '/support-requests', 'POST'] as const
}

export function getPostSupportRequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['support-requests']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['support-requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['support-requests']['post']>[0]
      options?: Parameters<(typeof client)['support-requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSupportRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['support-requests'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSupportRequests<
  TError = Exclude<Awaited<ReturnType<(typeof client)['support-requests']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['support-requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['support-requests']['post']>[0]
          options?: Parameters<(typeof client)['support-requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSupportRequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTransfersIdQueryKey(
  params: Parameters<typeof client.transfers>[0],
  options?: Parameters<ReturnType<typeof client.transfers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transfers', '/transfers/{id}', params, keyArgs] as const
}

export function getTransfersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.transfers>[0],
  options?: Parameters<ReturnType<typeof client.transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransfersIdQueryKey>
  >({
    queryKey: getTransfersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTransfersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransfersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTransfersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTransfersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransfersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTransfersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTransfersIdMutationKey() {
  return ['transfers', '/transfers/{id}', 'PUT'] as const
}

export function getPutTransfersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transfers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transfers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.transfers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTransfersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTransfersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.transfers>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transfers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transfers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.transfers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTransfersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteTransfersIdMutationKey() {
  return ['transfers', '/transfers/{id}', 'DELETE'] as const
}

export function getDeleteTransfersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.transfers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.transfers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.transfers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.transfers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTransfersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.transfers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTransfersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transfers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.transfers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.transfers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.transfers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.transfers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTransfersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserQueryKey(options?: Parameters<typeof client.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user', keyArgs] as const
}

export function getUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(options?: Parameters<typeof client.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserQueryKey>
  >({
    queryKey: getUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUser<
  TData = Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserMutationKey() {
  return ['user', '/user', 'PUT'] as const
}

export function getPutUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.put>[0]
      options?: Parameters<typeof client.user.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.put>[0]
          options?: Parameters<typeof client.user.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserApiKeysQueryKey(
  options?: Parameters<(typeof client.user)['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/api-keys', keyArgs] as const
}

export function getUserApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.user)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserApiKeysQueryKey>
  >({
    queryKey: getUserApiKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.user)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserApiKeys<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user)['api-keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserApiKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.user)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserApiKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserApiKeysMutationKey() {
  return ['user', '/user/api-keys', 'POST'] as const
}

export function getPostUserApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.user)['api-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.user)['api-keys']['post']>[0]
      options?: Parameters<(typeof client.user)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user)['api-keys']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.user)['api-keys']['post']>[0]
          options?: Parameters<(typeof client.user)['api-keys']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserApiKeysIdMutationKey() {
  return ['user', '/user/api-keys/{id}', 'DELETE'] as const
}

export function getDeleteUserApiKeysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.user)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.user)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.user)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.user)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.user)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserApiKeysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserApiKeysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.user)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.user)['api-keys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.user)['api-keys']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.user)['api-keys']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.user)['api-keys']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserApiKeysIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserOtpAppMutationKey() {
  return ['user', '/user/otp/app', 'POST'] as const
}

export function getPostUserOtpAppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.app.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.otp.app.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.otp.app.post>[0]
      options?: Parameters<typeof client.user.otp.app.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserOtpAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp.app.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserOtpApp<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.app.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.otp.app.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.otp.app.post>[0]
          options?: Parameters<typeof client.user.otp.app.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserOtpAppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserOtpAppMutationKey() {
  return ['user', '/user/otp/app', 'DELETE'] as const
}

export function getDeleteUserOtpAppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.app.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.otp.app.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.otp.app.delete>[0]
      options?: Parameters<typeof client.user.otp.app.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserOtpAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp.app.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserOtpApp<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.app.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.otp.app.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.otp.app.delete>[0]
          options?: Parameters<typeof client.user.otp.app.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserOtpAppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserOtpRecoveryCodesQueryKey() {
  return ['user', '/user/otp/recovery-codes'] as const
}

export function getUserOtpRecoveryCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.user.otp)['recovery-codes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserOtpRecoveryCodesQueryKey>
  >({
    queryKey: getUserOtpRecoveryCodesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.user.otp['recovery-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserOtpRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserOtpRecoveryCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.user.otp)['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserOtpRecoveryCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserOtpRecoveryCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserOtpRecoveryCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.user.otp)['recovery-codes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserOtpRecoveryCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserOtpRecoveryCodesMutationKey() {
  return ['user', '/user/otp/recovery-codes', 'POST'] as const
}

export function getPostUserOtpRecoveryCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.user.otp)['recovery-codes']['post']>[0]
      options?: Parameters<(typeof client.user.otp)['recovery-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserOtpRecoveryCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp['recovery-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserOtpRecoveryCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.user.otp)['recovery-codes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.user.otp)['recovery-codes']['post']>[0]
          options?: Parameters<(typeof client.user.otp)['recovery-codes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserOtpRecoveryCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserOtpSmsMutationKey() {
  return ['user', '/user/otp/sms', 'POST'] as const
}

export function getPostUserOtpSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.otp.sms.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.otp.sms.post>[0]
      options?: Parameters<typeof client.user.otp.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserOtpSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserOtpSms<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.otp.sms.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.otp.sms.post>[0]
          options?: Parameters<typeof client.user.otp.sms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserOtpSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserOtpSmsMutationKey() {
  return ['user', '/user/otp/sms', 'DELETE'] as const
}

export function getDeleteUserOtpSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.sms.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.otp.sms.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.otp.sms.delete>[0]
      options?: Parameters<typeof client.user.otp.sms.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserOtpSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp.sms.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserOtpSms<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.sms.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.otp.sms.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.user.otp.sms.delete>[0]
          options?: Parameters<typeof client.user.otp.sms.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserOtpSmsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserOtpSmsReceiveMutationKey() {
  return ['user', '/user/otp/sms/receive', 'POST'] as const
}

export function getPostUserOtpSmsReceiveMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.sms.receive.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.otp.sms.receive.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.user.otp.sms.receive.post>[0]
      options?: Parameters<typeof client.user.otp.sms.receive.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserOtpSmsReceiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp.sms.receive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserOtpSmsReceive<
  TError = Exclude<Awaited<ReturnType<typeof client.user.otp.sms.receive.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.user.otp.sms.receive.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.user.otp.sms.receive.post>[0]
          options?: Parameters<typeof client.user.otp.sms.receive.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserOtpSmsReceiveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserOtpVerifyOtpMutationKey() {
  return ['user', '/user/otp/verify/{otp}', 'POST'] as const
}

export function getPostUserOtpVerifyOtpMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.otp.verify>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user.otp.verify>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user.otp.verify>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user.otp.verify>['post']>[0]
      options?: Parameters<ReturnType<typeof client.user.otp.verify>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserOtpVerifyOtpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.otp.verify(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserOtpVerifyOtp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.otp.verify>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user.otp.verify>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user.otp.verify>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.user.otp.verify>['post']>[0]
          options?: Parameters<ReturnType<typeof client.user.otp.verify>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserOtpVerifyOtpMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserdataValidateMutationKey() {
  return ['userdata', '/userdata/validate', 'POST'] as const
}

export function getPostUserdataValidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.userdata.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.userdata.validate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.userdata.validate.post>[0]
      options?: Parameters<typeof client.userdata.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserdataValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userdata.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserdataValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.userdata.validate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.userdata.validate.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.userdata.validate.post>[0]
          options?: Parameters<typeof client.userdata.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserdataValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsersIdQueryKey(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users/{id}', params, keyArgs] as const
}

export function getUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdQueryKey>
  >({
    queryKey: getUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersIdCustomdataQueryKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{id}/customdata', params] as const
}

export function getUsersIdCustomdataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: Parameters<ReturnType<typeof client.users>['customdata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsersIdCustomdataQueryKey>
  >({
    queryKey: getUsersIdCustomdataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .users(params)
        .customdata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUsersIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersIdCustomdataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersIdCustomdata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.users>['customdata']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsersIdCustomdataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.users>['customdata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersIdCustomdataQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVerifyEmailMutationKey() {
  return ['verify-email', '/verify-email', 'PUT'] as const
}

export function getPutVerifyEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['verify-email']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['verify-email']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['verify-email']['put']>[0]
      options?: Parameters<(typeof client)['verify-email']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['verify-email'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVerifyEmail<
  TError = Exclude<Awaited<ReturnType<(typeof client)['verify-email']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['verify-email']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['verify-email']['put']>[0]
          options?: Parameters<(typeof client)['verify-email']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVerifyEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerifyEmailMutationKey() {
  return ['verify-email', '/verify-email', 'POST'] as const
}

export function getPostVerifyEmailMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['verify-email']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['verify-email']['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['verify-email']['post']>[0]
      options: Parameters<(typeof client)['verify-email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['verify-email'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifyEmail<
  TError = Exclude<Awaited<ReturnType<(typeof client)['verify-email']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['verify-email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['verify-email']['post']>[0]
          options: Parameters<(typeof client)['verify-email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVerifyEmailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVirtualCircuitsIdEventsQueryKey(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtual-circuits', '/virtual-circuits/{id}/events', params, keyArgs] as const
}

export function getVirtualCircuitsIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualCircuitsIdEventsQueryKey>
  >({
    queryKey: getVirtualCircuitsIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['virtual-circuits'](params).events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualCircuitsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualCircuitsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVirtualCircuitsIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVirtualCircuitsIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualCircuitsIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVirtualCircuitsIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVirtualCircuitsIdQueryKey(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtual-circuits', '/virtual-circuits/{id}', params, keyArgs] as const
}

export function getVirtualCircuitsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualCircuitsIdQueryKey>
  >({
    queryKey: getVirtualCircuitsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['virtual-circuits'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualCircuitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualCircuitsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVirtualCircuitsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVirtualCircuitsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualCircuitsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVirtualCircuitsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVirtualCircuitsIdMutationKey() {
  return ['virtual-circuits', '/virtual-circuits/{id}', 'PUT'] as const
}

export function getPutVirtualCircuitsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['virtual-circuits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['virtual-circuits']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVirtualCircuitsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['virtual-circuits'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVirtualCircuitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['virtual-circuits']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVirtualCircuitsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVirtualCircuitsIdMutationKey() {
  return ['virtual-circuits', '/virtual-circuits/{id}', 'DELETE'] as const
}

export function getDeleteVirtualCircuitsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['virtual-circuits']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualCircuitsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['virtual-circuits'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualCircuitsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['virtual-circuits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-circuits']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['virtual-circuits']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVirtualCircuitsIdMutationOptions<TError, TOnMutateResult>(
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

export function getVirtualNetworksIdQueryKey(
  params: Parameters<(typeof client)['virtual-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['virtual-networks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtual-networks', '/virtual-networks/{id}', params, keyArgs] as const
}

export function getVirtualNetworksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['virtual-networks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVirtualNetworksIdQueryKey>
  >({
    queryKey: getVirtualNetworksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['virtual-networks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVirtualNetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-networks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualNetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['virtual-networks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVirtualNetworksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVirtualNetworksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['virtual-networks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVirtualNetworksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['virtual-networks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVirtualNetworksIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteVirtualNetworksIdMutationKey() {
  return ['virtual-networks', '/virtual-networks/{id}', 'DELETE'] as const
}

export function getDeleteVirtualNetworksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['virtual-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['virtual-networks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['virtual-networks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVirtualNetworksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['virtual-networks'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVirtualNetworksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['virtual-networks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['virtual-networks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['virtual-networks']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['virtual-networks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVirtualNetworksIdMutationOptions<TError, TOnMutateResult>(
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

export function getVrfsIdQueryKey(
  params: Parameters<typeof client.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.vrfs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vrfs', '/vrfs/{id}', params, keyArgs] as const
}

export function getVrfsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.vrfs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVrfsIdQueryKey>
  >({
    queryKey: getVrfsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vrfs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVrfsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrfs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVrfsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVrfsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrfs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVrfsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVrfsIdMutationKey() {
  return ['vrfs', '/vrfs/{id}', 'PUT'] as const
}

export function getPutVrfsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vrfs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vrfs>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vrfs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.vrfs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVrfsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vrfs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVrfsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vrfs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.vrfs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVrfsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVrfsIdMutationKey() {
  return ['vrfs', '/vrfs/{id}', 'DELETE'] as const
}

export function getDeleteVrfsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vrfs>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.vrfs>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.vrfs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.vrfs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVrfsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vrfs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVrfsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.vrfs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.vrfs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.vrfs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVrfsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVrfsIdIpsQueryKey(
  params: Parameters<typeof client.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.vrfs>['ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vrfs', '/vrfs/{id}/ips', params, keyArgs] as const
}

export function getVrfsIdIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.vrfs>['ips']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVrfsIdIpsQueryKey>
  >({
    queryKey: getVrfsIdIpsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vrfs(params)
        .ips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVrfsIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrfs>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVrfsIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVrfsIdIps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsIdIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrfs>['ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVrfsIdIpsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVrfsVrfIdIpsIdQueryKey(
  params: Parameters<typeof client.vrfs>[0],
  params2: Parameters<ReturnType<typeof client.vrfs>['ips']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vrfs', '/vrfs/{vrf_id}/ips/{id}', params, params2, keyArgs] as const
}

export function getVrfsVrfIdIpsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  params2: Parameters<ReturnType<typeof client.vrfs>['ips']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVrfsVrfIdIpsIdQueryKey>
  >({
    queryKey: getVrfsVrfIdIpsIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vrfs(params)
        .ips(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVrfsVrfIdIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  params2: Parameters<ReturnType<typeof client.vrfs>['ips']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsVrfIdIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVrfsVrfIdIpsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVrfsVrfIdIpsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  params2: Parameters<ReturnType<typeof client.vrfs>['ips']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsVrfIdIpsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.vrfs>['ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVrfsVrfIdIpsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getVrfsIdRoutesQueryKey(
  params: Parameters<typeof client.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.vrfs>['routes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vrfs', '/vrfs/{id}/routes', params, keyArgs] as const
}

export function getVrfsIdRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: Parameters<ReturnType<typeof client.vrfs>['routes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVrfsIdRoutesQueryKey>
  >({
    queryKey: getVrfsIdRoutesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .vrfs(params)
        .routes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVrfsIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrfs>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVrfsIdRoutesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVrfsIdRoutes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVrfsIdRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.vrfs>['routes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVrfsIdRoutesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVrfsIdRoutesMutationKey() {
  return ['vrfs', '/vrfs/{id}/routes', 'POST'] as const
}

export function getPostVrfsIdRoutesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.vrfs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.vrfs>['routes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.vrfs>['routes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVrfsIdRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.vrfs(params).routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVrfsIdRoutes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.vrfs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.vrfs>['routes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.vrfs>['routes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.vrfs>['routes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVrfsIdRoutesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
