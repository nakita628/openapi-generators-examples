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

export function getV2Key() {
  return ['v2'] as const
}

export function getV1AgentSettingsThinkModelsQueryKey() {
  return ['v1', '/v1/agent/settings/think/models'] as const
}

export function getV1AgentSettingsThinkModelsQueryOptions(
  options?: Parameters<typeof client.v1.agent.settings.think.models.get>[0],
) {
  return {
    queryKey: getV1AgentSettingsThinkModelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.agent.settings.think.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AgentSettingsThinkModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.agent.settings.think.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.agent.settings.think.models.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.agent.settings.think.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.agent.settings.think.models.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AgentSettingsThinkModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.agent.settings.think.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AgentSettingsThinkModelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.agent.settings.think.models.get({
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

export function getV1ProjectsProjectIdAgentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_id}/agents', toValue(params)] as const
}

export function getV1ProjectsProjectIdAgentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['agents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdAgentsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .agents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdAgentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdAgentsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .agents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdAgentsMutationKey() {
  return ['v1', '/v1/projects/{project_id}/agents', 'POST'] as const
}

export function getPostV1ProjectsProjectIdAgentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['agents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['agents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['agents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['agents']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsProjectIdAgentsMutationOptions<TError, TOnMutateResult>(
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

export function getV1ProjectsProjectIdAgentsAgentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/agents/{agent_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdAgentsAgentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdAgentsAgentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .agents(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdAgentsAgentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdAgentsAgentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdAgentsAgentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .agents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectIdAgentsAgentIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}/agents/{agent_id}', 'PUT'] as const
}

export function getPutV1ProjectsProjectIdAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectIdAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .agents(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectIdAgentsAgentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agents']>['put']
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
  const mutationDefaults = getPutV1ProjectsProjectIdAgentsAgentIdMutationOptions<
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

export function getDeleteV1ProjectsProjectIdAgentsAgentIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}/agents/{agent_id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdAgentsAgentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdAgentsAgentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .agents(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdAgentsAgentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['agents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agents']>['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdAgentsAgentIdMutationOptions<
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

export function getV1ProjectsProjectIdAgentVariablesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_id}/agent-variables', toValue(params)] as const
}

export function getV1ProjectsProjectIdAgentVariablesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['agent-variables']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdAgentVariablesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['agent-variables'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdAgentVariables<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdAgentVariablesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['agent-variables']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdAgentVariablesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          ['agent-variables'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdAgentVariablesMutationKey() {
  return ['v1', '/v1/projects/{project_id}/agent-variables', 'POST'] as const
}

export function getPostV1ProjectsProjectIdAgentVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['agent-variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['agent-variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdAgentVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['agent-variables'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdAgentVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['agent-variables']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['agent-variables']['post']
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
  const mutationDefaults = getPostV1ProjectsProjectIdAgentVariablesMutationOptions<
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

export function getV1ProjectsProjectIdAgentVariablesVariableIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/agent-variables/{variable_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdAgentVariablesVariableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdAgentVariablesVariableIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['agent-variables'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdAgentVariablesVariableId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdAgentVariablesVariableIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdAgentVariablesVariableIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          ['agent-variables'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdAgentVariablesVariableIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}/agent-variables/{variable_id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdAgentVariablesVariableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdAgentVariablesVariableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['agent-variables'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdAgentVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdAgentVariablesVariableIdMutationOptions<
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

export function getPatchV1ProjectsProjectIdAgentVariablesVariableIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}/agent-variables/{variable_id}', 'PATCH'] as const
}

export function getPatchV1ProjectsProjectIdAgentVariablesVariableIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectIdAgentVariablesVariableIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['agent-variables'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ProjectsProjectIdAgentVariablesVariableId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v1.projects>['agent-variables']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['agent-variables']>['patch']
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
  const mutationDefaults = getPatchV1ProjectsProjectIdAgentVariablesVariableIdMutationOptions<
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

export function getPostV1ListenMutationKey() {
  return ['v1', '/v1/listen', 'POST'] as const
}

export function getPostV1ListenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.listen.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.listen.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.listen.post>[0]
      options?: Parameters<typeof client.v1.listen.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ListenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.listen.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Listen<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.listen.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.listen.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.listen.post>[0]
            options?: Parameters<typeof client.v1.listen.post>[1]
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
  const mutationDefaults = getPostV1ListenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1SpeakMutationKey() {
  return ['v1', '/v1/speak', 'POST'] as const
}

export function getPostV1SpeakMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.speak.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.speak.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.speak.post>[0]
      options?: Parameters<typeof client.v1.speak.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SpeakMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Speak<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.speak.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.speak.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.speak.post>[0]
            options?: Parameters<typeof client.v1.speak.post>[1]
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
  const mutationDefaults = getPostV1SpeakMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ReadMutationKey() {
  return ['v1', '/v1/read', 'POST'] as const
}

export function getPostV1ReadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.read.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.read.post>[0]
      options?: Parameters<typeof client.v1.read.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Read<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.read.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.read.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.read.post>[0]
            options?: Parameters<typeof client.v1.read.post>[1]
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
  const mutationDefaults = getPostV1ReadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsQueryKey() {
  return ['v1', '/v1/projects'] as const
}

export function getV1ProjectsQueryOptions(options?: Parameters<typeof client.v1.projects.get>[0]) {
  return {
    queryKey: getV1ProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.projects.get({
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

export function getV1ProjectsProjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectId<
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
          ReturnType<typeof getV1ProjectsProjectIdQueryKey>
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
      queryKey: computed(() => getV1ProjectsProjectIdQueryKey(params, clientOptions)),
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

export function getDeleteV1ProjectsProjectIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1ProjectsProjectIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}', 'PATCH'] as const
}

export function getPatchV1ProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1ProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1ProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['patch']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['patch']>[1]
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
  const mutationDefaults = getPatchV1ProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1ProjectsProjectIdLeaveMutationKey() {
  return ['v1', '/v1/projects/{project_id}/leave', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['leave']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['leave']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.projects>['leave']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['leave']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).leave.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['leave']['delete']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['leave']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.projects>['leave']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['leave']['delete']>[1]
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdLeaveMutationOptions<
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

export function getV1ProjectsProjectIdModelsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/models', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['models']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdModelsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .models.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['models']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['models']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['models']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['models']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['models']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdModelsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .models.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdModelsModelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['models']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/models/{model_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdModelsModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['models']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['models']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdModelsModelIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .models(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['models']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['models']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['models']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['models']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['models']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdModelsModelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['models']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdModelsModelIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .models(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ModelsQueryKey(options?: Parameters<typeof client.v1.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/models', keyArgs] as const
}

export function getV1ModelsQueryOptions(options?: Parameters<typeof client.v1.models.get>[0]) {
  return {
    queryKey: getV1ModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Models<
  TData = Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.models.get({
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

export function getV1ModelsModelIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.models>[0]>,
) {
  return ['v1', '/v1/models/{model_id}', toValue(params)] as const
}

export function getV1ModelsModelIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.models>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ModelsModelIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ModelsModelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ModelsModelIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ModelsModelIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/keys', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .keys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdKeysMutationKey() {
  return ['v1', '/v1/projects/{project_id}/keys', 'POST'] as const
}

export function getPostV1ProjectsProjectIdKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['keys']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsProjectIdKeysMutationOptions<TError, TOnMutateResult>(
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

export function getV1ProjectsProjectIdKeysKeyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['keys']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/keys/{key_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdKeysKeyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['keys']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdKeysKeyIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .keys(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdKeysKeyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdKeysKeyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdKeysKeyIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .keys(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdKeysKeyIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}/keys/{key_id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdKeysKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['keys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .keys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['keys']>['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdKeysKeyIdMutationOptions<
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

export function getV1ProjectsProjectIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_id}/members', toValue(params)] as const
}

export function getV1ProjectsProjectIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdMembersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdMembersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdMembersMemberIdMutationKey() {
  return ['v1', '/v1/projects/{project_id}/members/{member_id}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdMembersMemberIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdMembersMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdMembersMemberId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['members']>['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdMembersMemberIdMutationOptions<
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

export function getV1ProjectsProjectIdMembersMemberIdScopesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/members/{member_id}/scopes',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdMembersMemberIdScopesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdMembersMemberIdScopesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .members(toValue(params2))
        .scopes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdMembersMemberIdScopes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdMembersMemberIdScopesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdMembersMemberIdScopesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .members(toValue(params2))
          .scopes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1ProjectsProjectIdMembersMemberIdScopesMutationKey() {
  return ['v1', '/v1/projects/{project_id}/members/{member_id}/scopes', 'PUT'] as const
}

export function getPutV1ProjectsProjectIdMembersMemberIdScopesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ProjectsProjectIdMembersMemberIdScopesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .members(toValue(params2))
        .scopes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1ProjectsProjectIdMembersMemberIdScopes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['members']>['scopes']['put']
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
  const mutationDefaults = getPutV1ProjectsProjectIdMembersMemberIdScopesMutationOptions<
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

export function getV1ProjectsProjectIdInvitesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_id}/invites', toValue(params)] as const
}

export function getV1ProjectsProjectIdInvitesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['invites']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdInvitesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .invites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdInvites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdInvitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['invites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdInvitesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .invites.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1ProjectsProjectIdInvitesMutationKey() {
  return ['v1', '/v1/projects/{project_id}/invites', 'POST'] as const
}

export function getPostV1ProjectsProjectIdInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.projects>['invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.projects>['invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.projects(toValue(params)).invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['post']>>['error'],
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
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['invites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.projects>['invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['invites']['post']>[1]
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
  const mutationDefaults = getPostV1ProjectsProjectIdInvitesMutationOptions<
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

export function getDeleteV1ProjectsProjectIdInvitesEmailMutationKey() {
  return ['v1', '/v1/projects/{project_id}/invites/{email}', 'DELETE'] as const
}

export function getDeleteV1ProjectsProjectIdInvitesEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['invites']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProjectsProjectIdInvitesEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .invites(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdInvitesEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['invites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.projects>['invites']>['delete']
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
  const mutationDefaults = getDeleteV1ProjectsProjectIdInvitesEmailMutationOptions<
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

export function getV1ProjectsProjectIdRequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/requests', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdRequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['requests']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdRequestsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['requests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['requests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['requests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdRequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdRequestsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .requests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdRequestsRequestIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['requests']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/requests/{request_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdRequestsRequestIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['requests']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['requests']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdRequestsRequestIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .requests(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdRequestsRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['requests']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['requests']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['requests']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['requests']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdRequestsRequestIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['requests']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdRequestsRequestIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .requests(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdUsageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/usage', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdUsageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdUsageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .usage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdUsage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdUsageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdUsageQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .usage.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdUsageFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/usage/fields', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdUsageFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdUsageFieldsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .usage.fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdUsageFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdUsageFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdUsageFieldsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .usage.fields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdUsageBreakdownQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/usage/breakdown', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdUsageBreakdownQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdUsageBreakdownQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .usage.breakdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdUsageBreakdown<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdUsageBreakdownQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['usage']['breakdown']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdUsageBreakdownQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .usage.breakdown.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdBalancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return ['v1', '/v1/projects/{project_id}/balances', toValue(params)] as const
}

export function getV1ProjectsProjectIdBalancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['balances']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdBalancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .balances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['balances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['balances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['balances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['balances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdBalancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['balances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdBalancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .balances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdBalancesBalanceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['balances']>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/balances/{balance_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdBalancesBalanceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['balances']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['balances']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdBalancesBalanceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .balances(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdBalancesBalanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['balances']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['balances']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['balances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['balances']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['balances']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdBalancesBalanceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['balances']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdBalancesBalanceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .balances(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdBillingBreakdownQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/billing/breakdown', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdBillingBreakdownQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdBillingBreakdownQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .billing.breakdown.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdBillingBreakdown<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdBillingBreakdownQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['billing']['breakdown']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdBillingBreakdownQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .billing.breakdown.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdBillingFieldsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/billing/fields', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdBillingFieldsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdBillingFieldsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .billing.fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdBillingFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdBillingFieldsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['billing']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdBillingFieldsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .billing.fields.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdPurchasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['purchases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/purchases', toValue(params), keyArgs] as const
}

export function getV1ProjectsProjectIdPurchasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.projects>['purchases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsProjectIdPurchasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .purchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['purchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['purchases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['purchases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.projects>['purchases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdPurchasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['purchases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsProjectIdPurchasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .purchases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdSelfHostedDistributionCredentialsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/self-hosted/distribution/credentials',
    toValue(params),
  ] as const
}

export function getV1ProjectsProjectIdSelfHostedDistributionCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdSelfHostedDistributionCredentialsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['self-hosted'].distribution.credentials.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdSelfHostedDistributionCredentials<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.projects
                >['self-hosted']['distribution']['credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.projects
                >['self-hosted']['distribution']['credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsProjectIdSelfHostedDistributionCredentialsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdSelfHostedDistributionCredentialsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          ['self-hosted'].distribution.credentials.get({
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

export function getPostV1ProjectsProjectIdSelfHostedDistributionCredentialsMutationKey() {
  return ['v1', '/v1/projects/{project_id}/self-hosted/distribution/credentials', 'POST'] as const
}

export function getPostV1ProjectsProjectIdSelfHostedDistributionCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.projects
          >['self-hosted']['distribution']['credentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProjectsProjectIdSelfHostedDistributionCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['self-hosted'].distribution.credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ProjectsProjectIdSelfHostedDistributionCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']['post']
      >
    >['error'],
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
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.v1.projects
                >['self-hosted']['distribution']['credentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.v1.projects
              >['self-hosted']['distribution']['credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v1.projects
              >['self-hosted']['distribution']['credentials']['post']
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
  const mutationDefaults =
    getPostV1ProjectsProjectIdSelfHostedDistributionCredentialsMutationOptions<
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

export function getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
    >[0]
  >,
) {
  return [
    'v1',
    '/v1/projects/{project_id}/self-hosted/distribution/credentials/{distribution_credentials_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['self-hosted'].distribution.credentials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.v1.projects
                  >['self-hosted']['distribution']['credentials']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.v1.projects
                  >['self-hosted']['distribution']['credentials']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          ['self-hosted'].distribution.credentials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdMutationKey() {
  return [
    'v1',
    '/v1/projects/{project_id}/self-hosted/distribution/credentials/{distribution_credentials_id}',
    'DELETE',
  ] as const
}

export function getDeleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        ['self-hosted'].distribution.credentials(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.v1.projects
                  >['self-hosted']['distribution']['credentials']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v1.projects>['self-hosted']['distribution']['credentials']
              >['delete']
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
  const mutationDefaults =
    getDeleteV1ProjectsProjectIdSelfHostedDistributionCredentialsDistributionCredentialsIdMutationOptions<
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

export function getPostV1AuthGrantMutationKey() {
  return ['v1', '/v1/auth/grant', 'POST'] as const
}

export function getPostV1AuthGrantMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.grant.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.auth.grant.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.auth.grant.post>[0]
      options?: Parameters<typeof client.v1.auth.grant.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.auth.grant.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthGrant<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.auth.grant.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.auth.grant.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.auth.grant.post>[0]
            options?: Parameters<typeof client.v1.auth.grant.post>[1]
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
  const mutationDefaults = getPostV1AuthGrantMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2SpeakMutationKey() {
  return ['v2', '/v2/speak', 'POST'] as const
}

export function getPostV2SpeakMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.speak.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.speak.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.speak.post>[0]
      options: Parameters<typeof client.v2.speak.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SpeakMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.speak.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Speak<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.speak.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.speak.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.speak.post>[0]
            options: Parameters<typeof client.v2.speak.post>[1]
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
  const mutationDefaults = getPostV2SpeakMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
