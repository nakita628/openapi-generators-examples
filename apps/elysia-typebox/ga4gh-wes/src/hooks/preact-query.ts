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

export function useServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRuns<
  TData = Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRuns<
  TData = Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.runs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.runs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.runs.post>[0]
          options?: Parameters<typeof client.runs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunsRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.runs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunsRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRunsRunIdStatus<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunsRunIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunsRunIdStatus<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunsRunIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRunsRunIdTasks<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRunsRunIdTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRunsRunIdTasks<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRunsRunIdTasksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useRunsRunIdTasksTaskId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRunsRunIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRunsRunIdTasksTaskId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRunsRunIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostRunsRunIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.runs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.runs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRunsRunIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
