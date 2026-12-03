import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getRunsKey() {
  return ['runs'] as const
}

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['service-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInfoQueryKey>
  >({
    queryKey: getServiceInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['service-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getServiceInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRunsQueryKey(options?: Parameters<typeof client.runs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runs', '/runs', keyArgs] as const
}

export function getRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runs.get>>['error'], null>,
>(options?: Parameters<typeof client.runs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRunsQueryKey>
  >({
    queryKey: getRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRuns<
  TData = Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostRunsMutationKey() {
  return ['runs', '/runs', 'POST'] as const
}

export function getPostRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.runs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.runs.post>[0]
      options?: Parameters<typeof client.runs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.runs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.runs.post>[0]
            options?: Parameters<typeof client.runs.post>[1]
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
    const mutationDefaults = getPostRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRunsRunIdQueryKey(params: Parameters<typeof client.runs>[0]) {
  return ['runs', '/runs/{run_id}', params] as const
}

export function getRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runs>[0],
  options?: Parameters<ReturnType<typeof client.runs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRunsRunIdQueryKey>
  >({
    queryKey: getRunsRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .runs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.runs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRunsRunIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsRunIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRunsRunIdStatusQueryKey(params: Parameters<typeof client.runs>[0]) {
  return ['runs', '/runs/{run_id}/status', params] as const
}

export function getRunsRunIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runs>[0],
  options?: Parameters<ReturnType<typeof client.runs>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRunsRunIdStatusQueryKey>
  >({
    queryKey: getRunsRunIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .runs(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRunsRunIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.runs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRunsRunIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsRunIdStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRunsRunIdTasksQueryKey(
  params: Parameters<typeof client.runs>[0],
  options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runs', '/runs/{run_id}/tasks', params, keyArgs] as const
}

export function getRunsRunIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runs>[0],
  options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRunsRunIdTasksQueryKey>
  >({
    queryKey: getRunsRunIdTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .runs(params)
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRunsRunIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.runs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRunsRunIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRunsRunIdTasksQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getRunsRunIdTasksTaskIdQueryKey(
  params: Parameters<typeof client.runs>[0],
  params2: Parameters<ReturnType<typeof client.runs>['tasks']>[0],
) {
  return ['runs', '/runs/{run_id}/tasks/{task_id}', params, params2] as const
}

export function getRunsRunIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.runs>[0],
  params2: Parameters<ReturnType<typeof client.runs>['tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
  >({
    queryKey: getRunsRunIdTasksTaskIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .runs(params)
        .tasks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRunsRunIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.runs>[0],
  params2: () => Parameters<ReturnType<typeof client.runs>['tasks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRunsRunIdTasksTaskIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostRunsRunIdCancelMutationKey() {
  return ['runs', '/runs/{run_id}/cancel', 'POST'] as const
}

export function getPostRunsRunIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.runs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.runs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.runs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.runs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRunsRunIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.runs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRunsRunIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.runs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.runs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.runs>['cancel']['post']>[1]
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
    const mutationDefaults = getPostRunsRunIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
