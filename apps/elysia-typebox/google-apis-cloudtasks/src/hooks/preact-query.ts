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

export function getV2beta3Key() {
  return ['v2beta3'] as const
}

export function getV2beta3NameQueryKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{name}', params, keyArgs] as const
}

export function getV2beta3NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta3NameQueryKey>
  >({
    queryKey: getV2beta3NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta3(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2beta3NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2beta3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2beta3NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2beta3NameMutationKey() {
  return ['v2beta3', '/v2beta3/{name}', 'DELETE'] as const
}

export function getDeleteV2beta3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2beta3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2beta3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2beta3NameMutationKey() {
  return ['v2beta3', '/v2beta3/{name}', 'PATCH'] as const
}

export function getPatchV2beta3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2beta3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2beta3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2beta3NameLocationsQueryKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{name}/locations', params, keyArgs] as const
}

export function getV2beta3NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta3NameLocationsQueryKey>
  >({
    queryKey: getV2beta3NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta3(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta3NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta3NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta3NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta3NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2beta3ParentQueuesQueryKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{parent}/queues', params, keyArgs] as const
}

export function getV2beta3ParentQueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta3ParentQueuesQueryKey>
  >({
    queryKey: getV2beta3ParentQueuesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta3(params)
        .queues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta3ParentQueues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3ParentQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2beta3ParentQueuesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2beta3ParentQueues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3ParentQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2beta3ParentQueuesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2beta3ParentQueuesMutationKey() {
  return ['v2beta3', '/v2beta3/{parent}/queues', 'POST'] as const
}

export function getPostV2beta3ParentQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta3ParentQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(params).queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta3ParentQueues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta3ParentQueuesMutationOptions<TError, TOnMutateResult>(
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

export function getV2beta3ParentTasksQueryKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{parent}/tasks', params, keyArgs] as const
}

export function getV2beta3ParentTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2beta3ParentTasksQueryKey>
  >({
    queryKey: getV2beta3ParentTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta3(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2beta3ParentTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3ParentTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2beta3ParentTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2beta3ParentTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2beta3ParentTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2beta3ParentTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2beta3ParentTasksMutationKey() {
  return ['v2beta3', '/v2beta3/{parent}/tasks', 'POST'] as const
}

export function getPostV2beta3ParentTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2beta3ParentTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta3(params).tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2beta3ParentTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2beta3ParentTasksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
