import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createProjects<
  TData = Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Projects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Projects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.Projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Projects.post>[0]
            options?: Parameters<typeof client.Projects.post>[1]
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
    const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsProjectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsUsers<
  TData = Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ProjectsUsers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ProjectsUsers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ProjectsUsers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createProjectsProjectIdTasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['Tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdTasksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostProjectsProjectIdTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Tasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectsProjectIdTasksMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsProjectIdTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Projects>[0],
  params2: () => Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdTasksTaskIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  params2: () => Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProjectsProjectIdTasksTaskIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteProjectsProjectIdTasksTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  params2: () => Parameters<ReturnType<typeof client.Projects>['Tasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectsProjectIdTasksTaskIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsProjectIdTime<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdTimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Projects>['Time']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdTimeQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostProjectsProjectIdTime<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Projects>['Time']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectsProjectIdTimeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createProjectsProjectIdTimeTimeEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.Projects>[0],
  params2: () => Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProjectsProjectIdTimeTimeEntryIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.Projects>['Time']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectsProjectIdTimeTimeEntryIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  params2: () => Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutProjectsProjectIdTimeTimeEntryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteProjectsProjectIdTimeTimeEntryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Projects>['Time']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Projects>[0],
  params2: () => Parameters<ReturnType<typeof client.Projects>['Time']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectsProjectIdTimeTimeEntryIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
