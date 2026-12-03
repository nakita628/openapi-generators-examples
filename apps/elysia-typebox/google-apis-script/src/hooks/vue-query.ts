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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ProcessesQueryKey(options?: Parameters<typeof client.v1.processes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/processes', keyArgs] as const
}

export function getV1ProcessesQueryOptions(
  options?: Parameters<typeof client.v1.processes.get>[0],
) {
  return {
    queryKey: getV1ProcessesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.processes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Processes<
  TData = Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.processes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.processes.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ProcessesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.processes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProcessesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.processes.get({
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

export function getV1ProcessesListScriptProcessesQueryKey(
  options?: Parameters<(typeof client.v1)['processes:listScriptProcesses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/processes:listScriptProcesses', keyArgs] as const
}

export function getV1ProcessesListScriptProcessesQueryOptions(
  options?: Parameters<(typeof client.v1)['processes:listScriptProcesses']['get']>[0],
) {
  return {
    queryKey: getV1ProcessesListScriptProcessesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['processes:listScriptProcesses'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProcessesListScriptProcesses<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['processes:listScriptProcesses']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProcessesListScriptProcessesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['processes:listScriptProcesses']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProcessesListScriptProcessesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['processes:listScriptProcesses'].get({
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

export function usePostV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.projects.post>[0]
            options?: Parameters<typeof client.v1.projects.post>[1]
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
  const mutationDefaults = getPostV1ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsScriptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{scriptId}', toValue(params)] as const
}

export function getV1ProjectsScriptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsScriptIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsScriptIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/content', toValue(params), keyArgs] as const
}

export function getV1ProjectsScriptIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdContentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsScriptIdContentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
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
      const { data, error } = await client.v1.projects(toValue(params)).content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsScriptIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ProjectsScriptIdContentMutationOptions<TError, TOnMutateResult>(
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

export function getV1ProjectsScriptIdDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/deployments', toValue(params), keyArgs] as const
}

export function getV1ProjectsScriptIdDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptIdDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsScriptIdDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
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
      const { data, error } = await client.v1
        .projects(toValue(params))
        .deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsScriptIdDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['deployments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProjectsScriptIdDeploymentsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{scriptId}/deployments/{deploymentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsScriptIdDeploymentsDeploymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .deployments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptIdDeploymentsDeploymentId<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsScriptIdDeploymentsDeploymentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .deployments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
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
        .projects(toValue(params))
        .deployments(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsScriptIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1ProjectsScriptIdDeploymentsDeploymentIdMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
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
        .projects(toValue(params))
        .deployments(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsScriptIdDeploymentsDeploymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['deployments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['deployments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ProjectsScriptIdDeploymentsDeploymentIdMutationOptions<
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

export function getV1ProjectsScriptIdMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/metrics', toValue(params), keyArgs] as const
}

export function getV1ProjectsScriptIdMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptIdMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsScriptIdMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsScriptIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{scriptId}/versions', toValue(params), keyArgs] as const
}

export function getV1ProjectsScriptIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsScriptIdVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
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
      const { data, error } = await client.v1.projects(toValue(params)).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsScriptIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProjectsScriptIdVersionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsScriptIdVersionsVersionNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['versions']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{scriptId}/versions/{versionNumber}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsScriptIdVersionsVersionNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['versions']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsScriptIdVersionsVersionNumberQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .versions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsScriptIdVersionsVersionNumber<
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['versions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsScriptIdVersionsVersionNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsScriptIdVersionsVersionNumberQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .versions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
