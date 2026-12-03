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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AdminNameQueryKey(params: Parameters<typeof client.v1.admin>[0]) {
  return ['v1', '/v1/admin/{name}', params] as const
}

export function getV1AdminNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminNameQueryKey>
  >({
    queryKey: getV1AdminNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AdminNameMutationKey() {
  return ['v1', '/v1/admin/{name}', 'DELETE'] as const
}

export function getDeleteV1AdminNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AdminNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AdminName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AdminNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AdminNameMutationKey() {
  return ['v1', '/v1/admin/{name}', 'PATCH'] as const
}

export function getPatchV1AdminNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AdminNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AdminName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AdminNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AdminNameOperationsQueryKey(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{name}/operations', params, keyArgs] as const
}

export function getV1AdminNameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminNameOperationsQueryKey>
  >({
    queryKey: getV1AdminNameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminNameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminNameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminNamePartitionsQueryKey(params: Parameters<typeof client.v1.admin>[0]) {
  return ['v1', '/v1/admin/{name}/partitions', params] as const
}

export function getV1AdminNamePartitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['partitions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminNamePartitionsQueryKey>
  >({
    queryKey: getV1AdminNamePartitionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminNamePartitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNamePartitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['partitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminNamePartitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminNamePartitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['partitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNamePartitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['partitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminNamePartitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminNameSubscriptionsQueryKey(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{name}/subscriptions', params, keyArgs] as const
}

export function getV1AdminNameSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminNameSubscriptionsQueryKey>
  >({
    queryKey: getV1AdminNameSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminNameSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminNameSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminNameSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminNameSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AdminNameTopicsQueryKey(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{name}/topics', params, keyArgs] as const
}

export function getV1AdminNameTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminNameTopicsQueryKey>
  >({
    queryKey: getV1AdminNameTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminNameTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AdminNameTopicsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AdminNameTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminNameTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AdminNameTopicsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AdminParentReservationsQueryKey(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{parent}/reservations', params, keyArgs] as const
}

export function getV1AdminParentReservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminParentReservationsQueryKey>
  >({
    queryKey: getV1AdminParentReservationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .reservations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminParentReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminParentReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminParentReservationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminParentReservations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminParentReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminParentReservationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AdminParentReservationsMutationKey() {
  return ['v1', '/v1/admin/{parent}/reservations', 'POST'] as const
}

export function getPostV1AdminParentReservationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminParentReservationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(params).reservations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminParentReservations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['reservations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin>['reservations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminParentReservationsMutationOptions<TError, TOnMutateResult>(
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

export function getV1AdminParentSubscriptionsQueryKey(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{parent}/subscriptions', params, keyArgs] as const
}

export function getV1AdminParentSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminParentSubscriptionsQueryKey>
  >({
    queryKey: getV1AdminParentSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminParentSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminParentSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminParentSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminParentSubscriptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminParentSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminParentSubscriptionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AdminParentSubscriptionsMutationKey() {
  return ['v1', '/v1/admin/{parent}/subscriptions', 'POST'] as const
}

export function getPostV1AdminParentSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminParentSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(params).subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminParentSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['subscriptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin>['subscriptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminParentSubscriptionsMutationOptions<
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

export function getV1AdminParentTopicsQueryKey(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/admin/{parent}/topics', params, keyArgs] as const
}

export function getV1AdminParentTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AdminParentTopicsQueryKey>
  >({
    queryKey: getV1AdminParentTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .admin(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AdminParentTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminParentTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AdminParentTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AdminParentTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AdminParentTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AdminParentTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AdminParentTopicsMutationKey() {
  return ['v1', '/v1/admin/{parent}/topics', 'POST'] as const
}

export function getPostV1AdminParentTopicsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.admin>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AdminParentTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.admin(params).topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AdminParentTopics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.admin>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.admin>['topics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.admin>['topics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AdminParentTopicsMutationOptions<TError, TOnMutateResult>(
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

export function getV1CursorParentCursorsQueryKey(
  params: Parameters<typeof client.v1.cursor>[0],
  options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/cursor/{parent}/cursors', params, keyArgs] as const
}

export function getV1CursorParentCursorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cursor>[0],
  options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CursorParentCursorsQueryKey>
  >({
    queryKey: getV1CursorParentCursorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .cursor(params)
        .cursors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CursorParentCursors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cursor>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CursorParentCursorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1CursorParentCursorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1CursorParentCursors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.cursor>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.cursor>['cursors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CursorParentCursorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.cursor>['cursors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1CursorParentCursorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
