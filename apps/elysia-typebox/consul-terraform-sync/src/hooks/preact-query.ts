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

export function getV1StatusClusterQueryKey() {
  return ['v1', '/v1/status/cluster'] as const
}

export function getV1StatusClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.status.cluster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.cluster.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.status.cluster.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.status.cluster.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1StatusClusterQueryKey>
  >({
    queryKey: getV1StatusClusterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.status.cluster.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1StatusCluster<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.status.cluster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.cluster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.status.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatusClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.status.cluster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1StatusClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1StatusCluster<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.status.cluster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.cluster.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.status.cluster.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatusClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.status.cluster.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1StatusClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1HealthQueryKey() {
  return ['v1', '/v1/health'] as const
}

export function getV1HealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HealthQueryKey>
  >({
    queryKey: getV1HealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1HealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1HealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TasksQueryKey() {
  return ['v1', '/v1/tasks'] as const
}

export function getV1TasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TasksQueryKey>
  >({
    queryKey: getV1TasksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TasksMutationKey() {
  return ['v1', '/v1/tasks', 'POST'] as const
}

export function getPostV1TasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.tasks.post>[0]
      options?: Parameters<typeof client.v1.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.tasks.post>[0]
          options?: Parameters<typeof client.v1.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TasksNameQueryKey(params: Parameters<typeof client.v1.tasks>[0]) {
  return ['v1', '/v1/tasks/{name}', params] as const
}

export function getV1TasksNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tasks>[0],
  options?: Parameters<ReturnType<typeof client.v1.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TasksNameQueryKey>
  >({
    queryKey: getV1TasksNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TasksName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TasksNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TasksNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TasksName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TasksNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TasksNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1TasksNameMutationKey() {
  return ['v1', '/v1/tasks/{name}', 'DELETE'] as const
}

export function getDeleteV1TasksNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.tasks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TasksNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.tasks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TasksName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.tasks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.tasks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1TasksNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
