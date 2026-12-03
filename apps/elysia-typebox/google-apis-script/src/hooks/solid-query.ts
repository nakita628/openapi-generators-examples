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

export function getV1ProcessesQueryKey(options?: Parameters<typeof client.v1.processes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/processes', keyArgs] as const
}

export function getV1ProcessesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.processes.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.processes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProcessesQueryKey>
  >({
    queryKey: getV1ProcessesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.processes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Processes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.processes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProcessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.processes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ProcessesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ProcessesListScriptProcessesQueryKey(
  options?: Parameters<(typeof client.v1)['processes:listScriptProcesses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/processes:listScriptProcesses', keyArgs] as const
}

export function getV1ProcessesListScriptProcessesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['processes:listScriptProcesses']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProcessesListScriptProcessesQueryKey>
  >({
    queryKey: getV1ProcessesListScriptProcessesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['processes:listScriptProcesses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProcessesListScriptProcesses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProcessesListScriptProcessesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['processes:listScriptProcesses']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProcessesListScriptProcessesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ProjectsMutationKey() {
  return ['v1', '/v1/projects', 'POST'] as const
}

export function getPostV1ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.projects.post>[0]
      options?: Parameters<typeof client.v1.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.projects.post>[0]
            options?: Parameters<typeof client.v1.projects.post>[1]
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
    const mutationDefaults = getPostV1ProjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ProjectsScriptIdQueryKey(params: Parameters<typeof client.v1.projects>[0]) {
  return ['v1', '/v1/projects/{scriptId}', params] as const
}

export function getV1ProjectsScriptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ProjectsScriptIdContentQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/content', params, keyArgs] as const
}

export function getV1ProjectsScriptIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdContentQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV1ProjectsScriptIdContentMutationKey() {
  return ['v1', '/v1/projects/{scriptId}/content', 'PUT'] as const
}

export function getPutV1ProjectsScriptIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['content']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['content']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsScriptIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(params).content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ProjectsScriptIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['content']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['content']['put']>[1]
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
    const mutationDefaults = getPutV1ProjectsScriptIdContentMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ProjectsScriptIdDeploymentsQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/deployments', params, keyArgs] as const
}

export function getV1ProjectsScriptIdDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdDeploymentsQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdDeploymentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdDeploymentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ProjectsScriptIdDeploymentsMutationKey() {
  return ['v1', '/v1/projects/{scriptId}/deployments', 'POST'] as const
}

export function getPostV1ProjectsScriptIdDeploymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['deployments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsScriptIdDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(params).deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ProjectsScriptIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['deployments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['post']>[1]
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
    const mutationDefaults = getPostV1ProjectsScriptIdDeploymentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
) {
  return ['v1', '/v1/projects/{scriptId}/deployments/{deploymentId}', params, params2] as const
}

export function getV1ProjectsScriptIdDeploymentsDeploymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .deployments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptIdDeploymentsDeploymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdDeploymentsDeploymentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutV1ProjectsScriptIdDeploymentsDeploymentIdMutationKey() {
  return ['v1', '/v1/projects/{scriptId}/deployments/{deploymentId}', 'PUT'] as const
}

export function getPutV1ProjectsScriptIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsScriptIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(params)
        .deployments(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ProjectsScriptIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']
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
    const mutationDefaults = getPutV1ProjectsScriptIdDeploymentsDeploymentIdMutationOptions<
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

export function getDeleteV1ProjectsScriptIdDeploymentsDeploymentIdMutationKey() {
  return ['v1', '/v1/projects/{scriptId}/deployments/{deploymentId}', 'DELETE'] as const
}

export function getDeleteV1ProjectsScriptIdDeploymentsDeploymentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsScriptIdDeploymentsDeploymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(params)
        .deployments(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1ProjectsScriptIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']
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
    const mutationDefaults = getDeleteV1ProjectsScriptIdDeploymentsDeploymentIdMutationOptions<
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

export function getV1ProjectsScriptIdMetricsQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/metrics', params, keyArgs] as const
}

export function getV1ProjectsScriptIdMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdMetricsQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['metrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1ProjectsScriptIdVersionsQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/versions', params, keyArgs] as const
}

export function getV1ProjectsScriptIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdVersionsQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdVersionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1ProjectsScriptIdVersionsMutationKey() {
  return ['v1', '/v1/projects/{scriptId}/versions', 'POST'] as const
}

export function getPostV1ProjectsScriptIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsScriptIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ProjectsScriptIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['post']>[1]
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
    const mutationDefaults = getPostV1ProjectsScriptIdVersionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ProjectsScriptIdVersionsVersionNumberQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['versions']>[0],
) {
  return ['v1', '/v1/projects/{scriptId}/versions/{versionNumber}', params, params2] as const
}

export function getV1ProjectsScriptIdVersionsVersionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  params2: Parameters<ReturnType<typeof client.v1.projects>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsScriptIdVersionsVersionNumberQueryKey>
  >({
    queryKey: getV1ProjectsScriptIdVersionsVersionNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ProjectsScriptIdVersionsVersionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.projects>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ProjectsScriptIdVersionsVersionNumberQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ProjectsScriptIdVersionsVersionNumberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
