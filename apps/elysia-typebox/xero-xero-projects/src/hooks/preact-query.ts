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

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(options?: Parameters<typeof client.Projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Projects.get>[0]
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
  TData = Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Projects.get>[0]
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Projects.post>[0]
          options?: Parameters<typeof client.Projects.post>[1]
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

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.Projects>[0]) {
  return ['Projects', '/Projects/{projectId}', params] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsProjectIdMutationKey() {
  return ['Projects', '/Projects/{projectId}', 'PUT'] as const
}

export function getPutProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Projects>[0]) {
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
      const { data, error } = await client.Projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.Projects>[0]) {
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
      const { data, error } = await client.Projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: Omit<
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

export function getProjectsUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(options?: Parameters<typeof client.ProjectsUsers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsUsersQueryKey>
  >({
    queryKey: getProjectsUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ProjectsUsers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsUsers<
  TData = Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ProjectsUsers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsUsers<
  TData = Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ProjectsUsers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsProjectIdTasksQueryKey(
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects/{projectId}/Tasks', params, keyArgs] as const
}

export function getProjectsProjectIdTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTasksQueryKey>
  >({
    queryKey: getProjectsProjectIdTasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Projects(params)
        .Tasks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.Projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTasksQueryKey>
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
      ...getProjectsProjectIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTasksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.Projects>[0]) {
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
      const { data, error } = await client.Projects(params).Tasks.post(body, options)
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
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
) {
  return ['Projects', '/Projects/{projectId}/Tasks/{taskId}', params, params2] as const
}

export function getProjectsProjectIdTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTasksTaskIdQueryKey>
  >({
    queryKey: getProjectsProjectIdTasksTaskIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Projects(params)
        .Tasks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTasksTaskIdQueryKey>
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
      ...getProjectsProjectIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTasksTaskIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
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
      const { data, error } = await client.Projects(params).Tasks(params2).put(body, options)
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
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
      const { data, error } = await client.Projects(params).Tasks(params2).delete(body, options)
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Projects', '/Projects/{projectId}/Time', params, keyArgs] as const
}

export function getProjectsProjectIdTimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTimeQueryKey>
  >({
    queryKey: getProjectsProjectIdTimeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Projects(params)
        .Time.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.Projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTimeQueryKey>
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
      ...getProjectsProjectIdTimeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTimeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.Projects>[0]) {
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
      const { data, error } = await client.Projects(params).Time.post(body, options)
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
  params: Parameters<typeof client.Projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
) {
  return ['Projects', '/Projects/{projectId}/Time/{timeEntryId}', params, params2] as const
}

export function getProjectsProjectIdTimeTimeEntryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTimeTimeEntryIdQueryKey>
  >({
    queryKey: getProjectsProjectIdTimeTimeEntryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Projects(params)
        .Time(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTimeTimeEntryIdQueryKey>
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
      ...getProjectsProjectIdTimeTimeEntryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTimeTimeEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTimeTimeEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTimeTimeEntryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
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
      const { data, error } = await client.Projects(params).Time(params2).put(body, options)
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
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
      const { data, error } = await client.Projects(params).Time(params2).delete(body, options)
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
  params: Parameters<typeof client.Projects>[0],
  params2: Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
