import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createV1StatusCluster<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.status.cluster.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.status.cluster.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.status.cluster.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1StatusClusterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.status.cluster.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1StatusClusterQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createV1Health<
  TData = Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1HealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1HealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createV1Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1TasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.tasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1TasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.tasks.post>[0]
            options?: Parameters<typeof client.v1.tasks.post>[1]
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
    const mutationDefaults = getPostV1TasksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createV1TasksName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1TasksNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.tasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1TasksNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteV1TasksName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.tasks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1TasksNameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
