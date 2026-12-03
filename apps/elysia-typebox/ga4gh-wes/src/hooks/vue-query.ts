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

export function getRunsKey() {
  return ['runs'] as const
}

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions(
  options?: Parameters<(typeof client)['service-info']['get']>[0],
) {
  return {
    queryKey: getServiceInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['service-info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['service-info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getServiceInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServiceInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['service-info'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRunsQueryKey(options?: Parameters<typeof client.runs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runs', '/runs', keyArgs] as const
}

export function getRunsQueryOptions(options?: Parameters<typeof client.runs.get>[0]) {
  return {
    queryKey: getRunsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRuns<
  TData = Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.runs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.runs.get>>, { error: null }>['data'],
          ReturnType<typeof getRunsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.runs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRunsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.runs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.runs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.runs.post>[0]
            options?: Parameters<typeof client.runs.post>[1]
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

export function getRunsRunIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>) {
  return ['runs', '/runs/{run_id}', toValue(params)] as const
}

export function getRunsRunIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.runs>['get']>[0],
) {
  return {
    queryKey: computed(() => getRunsRunIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .runs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunsRunIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRunsRunIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .runs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRunsRunIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
) {
  return ['runs', '/runs/{run_id}/status', toValue(params)] as const
}

export function getRunsRunIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.runs>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getRunsRunIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .runs(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunsRunIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRunsRunIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .runs(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRunsRunIdTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['runs', '/runs/{run_id}/tasks', toValue(params), keyArgs] as const
}

export function getRunsRunIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getRunsRunIdTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .runs(toValue(params))
        .tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.runs>['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunsRunIdTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.runs>['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getRunsRunIdTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .runs(toValue(params))
          .tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRunsRunIdTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.runs>['tasks']>[0]>,
) {
  return ['runs', '/runs/{run_id}/tasks/{task_id}', toValue(params), toValue(params2)] as const
}

export function getRunsRunIdTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.runs>['tasks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getRunsRunIdTasksTaskIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .runs(toValue(params))
        .tasks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.runs>['tasks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.runs>['tasks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRunsRunIdTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getRunsRunIdTasksTaskIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .runs(toValue(params))
          .tasks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>) {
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
      const { data, error } = await client.runs(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.runs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
