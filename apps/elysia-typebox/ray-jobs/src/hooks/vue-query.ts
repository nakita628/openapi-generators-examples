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

export function getApiKey() {
  return ['api'] as const
}

export function getApiVersionQueryKey() {
  return ['api', '/api/version'] as const
}

export function getApiVersionQueryOptions(options?: Parameters<typeof client.api.version.get>[0]) {
  return {
    queryKey: getApiVersionQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVersion<
  TData = Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.version.get>>, { error: null }>['data'],
          ReturnType<typeof getApiVersionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVersionQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.version.get({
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

export function getApiJobsQueryKey() {
  return ['api', '/api/jobs'] as const
}

export function getApiJobsQueryOptions(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return {
    queryKey: getApiJobsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJobsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.jobs.get({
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

export function getPostApiJobsMutationKey() {
  return ['api', '/api/jobs', 'POST'] as const
}

export function getPostApiJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jobs.post>[0]
      options?: Parameters<typeof client.api.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.jobs.post>[0]
            options?: Parameters<typeof client.api.jobs.post>[1]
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
  const mutationDefaults = getPostApiJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobsSubmissionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{submission_id}', toValue(params)] as const
}

export function getApiJobsSubmissionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsSubmissionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsSubmissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsSubmissionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsSubmissionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiJobsSubmissionIdMutationKey() {
  return ['api', '/api/jobs/{submission_id}', 'DELETE'] as const
}

export function getDeleteApiJobsSubmissionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiJobsSubmissionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiJobsSubmissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['delete']>[1]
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
  const mutationDefaults = getDeleteApiJobsSubmissionIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiJobsSubmissionIdStopMutationKey() {
  return ['api', '/api/jobs/{submission_id}/stop', 'POST'] as const
}

export function getPostApiJobsSubmissionIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsSubmissionIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(toValue(params)).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsSubmissionIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['stop']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['stop']['post']>[1]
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
  const mutationDefaults = getPostApiJobsSubmissionIdStopMutationOptions<TError, TOnMutateResult>(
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

export function getApiJobsSubmissionIdLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{submission_id}/logs', toValue(params)] as const
}

export function getApiJobsSubmissionIdLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsSubmissionIdLogsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsSubmissionIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsSubmissionIdLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsSubmissionIdLogsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJobsSubmissionIdLogsTailQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
) {
  return ['api', '/api/jobs/{submission_id}/logs/tail', toValue(params)] as const
}

export function getApiJobsSubmissionIdLogsTailQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsSubmissionIdLogsTailQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .logs.tail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsSubmissionIdLogsTail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsSubmissionIdLogsTailQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['logs']['tail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsSubmissionIdLogsTailQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .logs.tail.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
