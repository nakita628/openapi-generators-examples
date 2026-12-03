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

export function getProjectsKey() {
  return ['Projects'] as const
}

export function getProjectsUsersKey() {
  return ['ProjectsUsers'] as const
}

export function getProjectsQueryKey(options?: Parameters<typeof client.Projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects', keyArgs] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.Projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.Projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.Projects.get({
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

export function getPostProjectsMutationKey() {
  return ['Projects', '/Projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Projects.post>[0]
      options?: Parameters<typeof client.Projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Projects.post>[0]
            options?: Parameters<typeof client.Projects.post>[1]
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

export function getProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
) {
  return ['Projects', '/Projects/{projectId}', toValue(params)] as const
}

export function getProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: Parameters<ReturnType<typeof client.Projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdMutationKey() {
  return ['Projects', '/Projects/{projectId}', 'PUT'] as const
}

export function getPutProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Projects(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['put']>[1]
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
  const mutationDefaults = getPutProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchProjectsProjectIdMutationKey() {
  return ['Projects', '/Projects/{projectId}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.Projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['patch']>[1]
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
  const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsUsersQueryKey(options?: Parameters<typeof client.ProjectsUsers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ProjectsUsers', '/ProjectsUsers', keyArgs] as const
}

export function getProjectsUsersQueryOptions(
  options?: Parameters<typeof client.ProjectsUsers.get>[0],
) {
  return {
    queryKey: getProjectsUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ProjectsUsers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsUsers<
  TData = Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ProjectsUsers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ProjectsUsers.get({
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

export function getProjectsProjectIdTasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects/{projectId}/Tasks', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdTasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTasksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Projects(toValue(params))
          .Tasks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdTasksMutationKey() {
  return ['Projects', '/Projects/{projectId}/Tasks', 'POST'] as const
}

export function getPostProjectsProjectIdTasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Projects(toValue(params)).Tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdTasksMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
) {
  return [
    'Projects',
    '/Projects/{projectId}/Tasks/{taskId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTasksTaskIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Tasks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTasksTaskIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Projects(toValue(params))
          .Tasks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdTasksTaskIdMutationKey() {
  return ['Projects', '/Projects/{projectId}/Tasks/{taskId}', 'PUT'] as const
}

export function getPutProjectsProjectIdTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Tasks(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>[1]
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
  const mutationDefaults = getPutProjectsProjectIdTasksTaskIdMutationOptions<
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

export function getDeleteProjectsProjectIdTasksTaskIdMutationKey() {
  return ['Projects', '/Projects/{projectId}/Tasks/{taskId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdTasksTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdTasksTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Tasks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteProjectsProjectIdTasksTaskIdMutationOptions<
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

export function getProjectsProjectIdTimeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects/{projectId}/Time', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdTimeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTimeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Time.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdTime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTimeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Projects(toValue(params))
          .Time.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdTimeMutationKey() {
  return ['Projects', '/Projects/{projectId}/Time', 'POST'] as const
}

export function getPostProjectsProjectIdTimeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Projects(toValue(params)).Time.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[0]
            options?: Parameters<ReturnType<typeof client.Projects>['Time']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdTimeMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdTimeTimeEntryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
) {
  return [
    'Projects',
    '/Projects/{projectId}/Time/{timeEntryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdTimeTimeEntryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTimeTimeEntryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Time(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdTimeTimeEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTimeTimeEntryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTimeTimeEntryIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .Projects(toValue(params))
          .Time(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdTimeTimeEntryIdMutationKey() {
  return ['Projects', '/Projects/{projectId}/Time/{timeEntryId}', 'PUT'] as const
}

export function getPutProjectsProjectIdTimeTimeEntryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdTimeTimeEntryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Time(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>[1]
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
  const mutationDefaults = getPutProjectsProjectIdTimeTimeEntryIdMutationOptions<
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

export function getDeleteProjectsProjectIdTimeTimeEntryIdMutationKey() {
  return ['Projects', '/Projects/{projectId}/Time/{timeEntryId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdTimeTimeEntryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdTimeTimeEntryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Projects(toValue(params))
        .Time(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.Projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.Projects>['Time']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']
            >[1]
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
  const mutationDefaults = getDeleteProjectsProjectIdTimeTimeEntryIdMutationOptions<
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
