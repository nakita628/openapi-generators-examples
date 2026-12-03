import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getApiKeysKey() {
  return ['api-keys'] as const
}

export function getClustersKey() {
  return ['clusters'] as const
}

export function getDefaultTemplatesKey() {
  return ['default-templates'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getNodesKey() {
  return ['nodes'] as const
}

export function getSandboxesKey() {
  return ['sandboxes'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getSnapshotsKey() {
  return ['snapshots'] as const
}

export function getTeamsKey() {
  return ['teams'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUnstableKey() {
  return ['unstable'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getVolumesKey() {
  return ['volumes'] as const
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTeamsTeamIDMetricsQueryKey(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamID}/metrics', params, keyArgs] as const
}

export function getTeamsTeamIDMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIDMetricsQueryKey>
  >({
    queryKey: getTeamsTeamIDMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsTeamIDMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIDMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTeamsTeamIDMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTeamsTeamIDMetricsMaxQueryKey(
  params: Parameters<typeof client.teams>[0],
  options: Parameters<ReturnType<typeof client.teams>['metrics']['max']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamID}/metrics/max', params, keyArgs] as const
}

export function getTeamsTeamIDMetricsMaxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.teams>[0],
  options: Parameters<ReturnType<typeof client.teams>['metrics']['max']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTeamsTeamIDMetricsMaxQueryKey>
  >({
    queryKey: getTeamsTeamIDMetricsMaxQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .teams(params)
        .metrics.max.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTeamsTeamIDMetricsMax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.teams>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTeamsTeamIDMetricsMaxQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.teams>['metrics']['max']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTeamsTeamIDMetricsMaxQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUnstableTeamsTeamIDStatusQueryKey(
  params: Parameters<typeof client.unstable.teams>[0],
) {
  return ['unstable', '/unstable/teams/{teamID}/status', params] as const
}

export function getUnstableTeamsTeamIDStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.teams>[0],
  options?: Parameters<ReturnType<typeof client.unstable.teams>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableTeamsTeamIDStatusQueryKey>
  >({
    queryKey: getUnstableTeamsTeamIDStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable
        .teams(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableTeamsTeamIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableTeamsTeamIDStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.teams>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableTeamsTeamIDStatusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUnstableTeamsTeamIDLimitsQueryKey(
  params: Parameters<typeof client.unstable.teams>[0],
) {
  return ['unstable', '/unstable/teams/{teamID}/limits', params] as const
}

export function getUnstableTeamsTeamIDLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.teams>[0],
  options?: Parameters<ReturnType<typeof client.unstable.teams>['limits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableTeamsTeamIDLimitsQueryKey>
  >({
    queryKey: getUnstableTeamsTeamIDLimitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable
        .teams(params)
        .limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableTeamsTeamIDLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableTeamsTeamIDLimitsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.teams>['limits']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableTeamsTeamIDLimitsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSandboxesQueryKey(options?: Parameters<typeof client.sandboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes', keyArgs] as const
}

export function getSandboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(options?: Parameters<typeof client.sandboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesQueryKey>
  >({
    queryKey: getSandboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandboxes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSandboxesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSandboxesMutationKey() {
  return ['sandboxes', '/sandboxes', 'POST'] as const
}

export function getPostSandboxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sandboxes.post>[0]
      options?: Parameters<typeof client.sandboxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sandboxes.post>[0]
            options?: Parameters<typeof client.sandboxes.post>[1]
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
    const mutationDefaults = getPostSandboxesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2SandboxesQueryKey(options?: Parameters<typeof client.v2.sandboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sandboxes', keyArgs] as const
}

export function getV2SandboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sandboxes.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.sandboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SandboxesQueryKey>
  >({
    queryKey: getV2SandboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sandboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Sandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sandboxes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2SandboxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sandboxes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2SandboxesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV2SandboxesMutationKey() {
  return ['v2', '/v2/sandboxes', 'POST'] as const
}

export function getPostV2SandboxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sandboxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.sandboxes.post>[0]
      options?: Parameters<typeof client.v2.sandboxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SandboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sandboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2Sandboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sandboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.sandboxes.post>[0]
            options?: Parameters<typeof client.v2.sandboxes.post>[1]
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
    const mutationDefaults = getPostV2SandboxesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSandboxesMetricsQueryKey(
  options: Parameters<typeof client.sandboxes.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/metrics', keyArgs] as const
}

export function getSandboxesMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sandboxes.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.metrics.get>>['error'], null>,
>(options: Parameters<typeof client.sandboxes.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sandboxes.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesMetricsQueryKey>
  >({
    queryKey: getSandboxesMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sandboxes.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSandboxesMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.sandboxes.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.metrics.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandboxes.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sandboxes.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSandboxesMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSandboxesSandboxIDLogsQueryKey(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxID}/logs', params, keyArgs] as const
}

export function getSandboxesSandboxIDLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesSandboxIDLogsQueryKey>
  >({
    queryKey: getSandboxesSandboxIDLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandboxes(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSandboxesSandboxIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesSandboxIDLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxesSandboxIDLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2SandboxesSandboxIDLogsQueryKey(
  params: Parameters<typeof client.v2.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.v2.sandboxes>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sandboxes/{sandboxID}/logs', params, keyArgs] as const
}

export function getV2SandboxesSandboxIDLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.v2.sandboxes>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SandboxesSandboxIDLogsQueryKey>
  >({
    queryKey: getV2SandboxesSandboxIDLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .sandboxes(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2SandboxesSandboxIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2SandboxesSandboxIDLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sandboxes>['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2SandboxesSandboxIDLogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSandboxesSandboxIDQueryKey(params: Parameters<typeof client.sandboxes>[0]) {
  return ['sandboxes', '/sandboxes/{sandboxID}', params] as const
}

export function getSandboxesSandboxIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesSandboxIDQueryKey>
  >({
    queryKey: getSandboxesSandboxIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSandboxesSandboxID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesSandboxIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxesSandboxIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteSandboxesSandboxIDMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}', 'DELETE'] as const
}

export function getDeleteSandboxesSandboxIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sandboxes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSandboxesSandboxIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSandboxesSandboxID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sandboxes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['delete']>[1]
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
    const mutationDefaults = getDeleteSandboxesSandboxIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSandboxesSandboxIDMetricsQueryKey(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxID}/metrics', params, keyArgs] as const
}

export function getSandboxesSandboxIDMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.sandboxes>['metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSandboxesSandboxIDMetricsQueryKey>
  >({
    queryKey: getSandboxesSandboxIDMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sandboxes(params)
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSandboxesSandboxIDMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSandboxesSandboxIDMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['metrics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSandboxesSandboxIDMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUnstableSandboxesSandboxIDRecordQueryKey(
  params: Parameters<typeof client.unstable.sandboxes>[0],
) {
  return ['unstable', '/unstable/sandboxes/{sandboxID}/record', params] as const
}

export function getUnstableSandboxesSandboxIDRecordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.unstable.sandboxes>['record']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableSandboxesSandboxIDRecordQueryKey>
  >({
    queryKey: getUnstableSandboxesSandboxIDRecordQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable
        .sandboxes(params)
        .record.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableSandboxesSandboxIDRecord<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableSandboxesSandboxIDRecordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.sandboxes>['record']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableSandboxesSandboxIDRecordQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostSandboxesSandboxIDPauseMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/pause', 'POST'] as const
}

export function getPostSandboxesSandboxIDPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['pause']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDPauseMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSandboxesSandboxIDResumeMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/resume', 'POST'] as const
}

export function getPostSandboxesSandboxIDResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['resume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['resume']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDResumeMutationOptions<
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

export function getPostSandboxesSandboxIDForkMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/fork', 'POST'] as const
}

export function getPostSandboxesSandboxIDForkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['fork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['fork']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['fork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDForkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['fork']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['fork']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['fork']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDForkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSandboxesSandboxIDConnectMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/connect', 'POST'] as const
}

export function getPostSandboxesSandboxIDConnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['connect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['connect']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['connect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['connect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['connect']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['connect']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDConnectMutationOptions<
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

export function getPostV2SandboxesSandboxIDConnectMutationKey() {
  return ['v2', '/v2/sandboxes/{sandboxID}/connect', 'POST'] as const
}

export function getPostV2SandboxesSandboxIDConnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['connect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.sandboxes>['connect']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.sandboxes>['connect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SandboxesSandboxIDConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sandboxes(params).connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2SandboxesSandboxIDConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['connect']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.sandboxes>['connect']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.sandboxes>['connect']['post']>[1]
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
    const mutationDefaults = getPostV2SandboxesSandboxIDConnectMutationOptions<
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

export function getPostSandboxesSandboxIDTimeoutMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/timeout', 'POST'] as const
}

export function getPostSandboxesSandboxIDTimeoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['timeout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['timeout']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['timeout']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['timeout']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDTimeoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).timeout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDTimeout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['timeout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['timeout']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['timeout']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['timeout']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDTimeoutMutationOptions<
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

export function getPutSandboxesSandboxIDPausedRetentionMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/paused-retention', 'PUT'] as const
}

export function getPutSandboxesSandboxIDPausedRetentionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['paused-retention']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['paused-retention']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['paused-retention']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['paused-retention']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSandboxesSandboxIDPausedRetentionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params)['paused-retention'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSandboxesSandboxIDPausedRetention<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['paused-retention']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['paused-retention']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['paused-retention']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['paused-retention']['put']>[1]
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
    const mutationDefaults = getPutSandboxesSandboxIDPausedRetentionMutationOptions<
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

export function getPutSandboxesSandboxIDNetworkMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/network', 'PUT'] as const
}

export function getPutSandboxesSandboxIDNetworkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['network']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['network']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['network']['put']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['network']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSandboxesSandboxIDNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).network.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSandboxesSandboxIDNetwork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['network']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['network']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['network']['put']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['network']['put']>[1]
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
    const mutationDefaults = getPutSandboxesSandboxIDNetworkMutationOptions<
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

export function getPostSandboxesSandboxIDRefreshesMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/refreshes', 'POST'] as const
}

export function getPostSandboxesSandboxIDRefreshesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['refreshes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['refreshes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['refreshes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['refreshes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDRefreshesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).refreshes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDRefreshes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['refreshes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['refreshes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['refreshes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['refreshes']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDRefreshesMutationOptions<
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

export function getPostSandboxesSandboxIDSnapshotsMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/snapshots', 'POST'] as const
}

export function getPostSandboxesSandboxIDSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSandboxesSandboxIDSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sandboxes(params).snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSandboxesSandboxIDSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[0]
            options?: Parameters<ReturnType<typeof client.sandboxes>['snapshots']['post']>[1]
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
    const mutationDefaults = getPostSandboxesSandboxIDSnapshotsMutationOptions<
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

export function getSnapshotsQueryKey(options?: Parameters<typeof client.snapshots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots', keyArgs] as const
}

export function getSnapshotsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(options?: Parameters<typeof client.snapshots.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSnapshotsQueryKey>
  >({
    queryKey: getSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSnapshots<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSnapshotsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snapshots.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSnapshotsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV3TemplatesMutationKey() {
  return ['v3', '/v3/templates', 'POST'] as const
}

export function getPostV3TemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.templates.post>[0]
      options?: Parameters<typeof client.v3.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV3Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.templates.post>[0]
            options?: Parameters<typeof client.v3.templates.post>[1]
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
    const mutationDefaults = getPostV3TemplatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV2TemplatesQueryKey(options?: Parameters<typeof client.v2.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/templates', keyArgs] as const
}

export function getV2TemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TemplatesQueryKey>
  >({
    queryKey: getV2TemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV2Templates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV2TemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2TemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTemplatesTemplateIDFilesHashQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['files']>[0],
) {
  return ['templates', '/templates/{templateID}/files/{hash}', params, params2] as const
}

export function getTemplatesTemplateIDFilesHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDFilesHashQueryKey>
  >({
    queryKey: getTemplatesTemplateIDFilesHashQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDFilesHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['files']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDFilesHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['files']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDFilesHashQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesQueryKey>
  >({
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDefaultTemplatesQueryKey() {
  return ['default-templates', '/default-templates'] as const
}

export function getDefaultTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['default-templates']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['default-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDefaultTemplatesQueryKey>
  >({
    queryKey: getDefaultTemplatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['default-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDefaultTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['default-templates']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDefaultTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['default-templates']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDefaultTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUnstableTemplatesSearchQueryKey(
  options?: Parameters<typeof client.unstable.templates.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/templates/search', keyArgs] as const
}

export function getUnstableTemplatesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.templates.search.get>>['error'], null>,
>(options?: Parameters<typeof client.unstable.templates.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableTemplatesSearchQueryKey>
  >({
    queryKey: getUnstableTemplatesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.templates.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableTemplatesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.templates.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableTemplatesSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.unstable.templates.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUnstableTemplatesSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUnstableBuildsQueryKey(
  options?: Parameters<typeof client.unstable.builds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/builds', keyArgs] as const
}

export function getUnstableBuildsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.builds.get>>['error'], null>,
>(options?: Parameters<typeof client.unstable.builds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableBuildsQueryKey>
  >({
    queryKey: getUnstableBuildsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableBuilds<
  TData = Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.builds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableBuildsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.unstable.builds.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUnstableBuildsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUnstableBuildsStatusesQueryKey(
  options: Parameters<typeof client.unstable.builds.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/builds/statuses', keyArgs] as const
}

export function getUnstableBuildsStatusesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>['error'], null>,
>(options: Parameters<typeof client.unstable.builds.statuses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableBuildsStatusesQueryKey>
  >({
    queryKey: getUnstableBuildsStatusesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.builds.statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableBuildsStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableBuildsStatusesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.unstable.builds.statuses.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getUnstableBuildsStatusesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getUnstableBuildsBuildIDQueryKey(
  params: Parameters<typeof client.unstable.builds>[0],
) {
  return ['unstable', '/unstable/builds/{buildID}', params] as const
}

export function getUnstableBuildsBuildIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.builds>[0],
  options?: Parameters<ReturnType<typeof client.unstable.builds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableBuildsBuildIDQueryKey>
  >({
    queryKey: getUnstableBuildsBuildIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable
        .builds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableBuildsBuildID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.builds>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableBuildsBuildIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.builds>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableBuildsBuildIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDQueryKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}', params, keyArgs] as const
}

export function getTemplatesTemplateIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDQueryKey>
  >({
    queryKey: getTemplatesTemplateIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteTemplatesTemplateIDMutationKey() {
  return ['templates', '/templates/{templateID}', 'DELETE'] as const
}

export function getDeleteTemplatesTemplateIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTemplateIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTemplatesTemplateID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['delete']>[1]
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
    const mutationDefaults = getDeleteTemplatesTemplateIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchTemplatesTemplateIDMutationKey() {
  return ['templates', '/templates/{templateID}', 'PATCH'] as const
}

export function getPatchTemplatesTemplateIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTemplatesTemplateIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchTemplatesTemplateID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.templates>['patch']>[1]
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
    const mutationDefaults = getPatchTemplatesTemplateIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDBuildsQueryKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}/builds', params, keyArgs] as const
}

export function getTemplatesTemplateIDBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDBuildsQueryKey>
  >({
    queryKey: getTemplatesTemplateIDBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDBuildsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['builds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDBuildsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2TemplatesTemplateIDBuildsBuildIDMutationKey() {
  return ['v2', '/v2/templates/{templateID}/builds/{buildID}', 'POST'] as const
}

export function getPostV2TemplatesTemplateIDBuildsBuildIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.templates>[0],
  params2: Parameters<ReturnType<typeof client.v2.templates>['builds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TemplatesTemplateIDBuildsBuildIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.templates(params).builds(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2TemplatesTemplateIDBuildsBuildID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.v2.templates>['builds']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']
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
    const mutationDefaults = getPostV2TemplatesTemplateIDBuildsBuildIDMutationOptions<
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

export function getV2TemplatesTemplateIDQueryKey(
  params: Parameters<typeof client.v2.templates>[0],
) {
  return ['v2', '/v2/templates/{templateID}', params] as const
}

export function getV2TemplatesTemplateIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.templates>[0],
  options?: Parameters<ReturnType<typeof client.v2.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TemplatesTemplateIDQueryKey>
  >({
    queryKey: getV2TemplatesTemplateIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2TemplatesTemplateID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2TemplatesTemplateIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.templates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2TemplatesTemplateIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchV2TemplatesTemplateIDMutationKey() {
  return ['v2', '/v2/templates/{templateID}', 'PATCH'] as const
}

export function getPatchV2TemplatesTemplateIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.templates>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.templates>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.templates>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2TemplatesTemplateIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.templates(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV2TemplatesTemplateID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2.templates>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.templates>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.templates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.templates>['patch']>[1]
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
    const mutationDefaults = getPatchV2TemplatesTemplateIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDBuildsBuildIDStatusQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['builds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'templates',
    '/templates/{templateID}/builds/{buildID}/status',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTemplatesTemplateIDBuildsBuildIDStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['builds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDBuildsBuildIDStatusQueryKey>
  >({
    queryKey: getTemplatesTemplateIDBuildsBuildIDStatusQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .builds(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDBuildsBuildIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['builds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDBuildsBuildIDStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDBuildsBuildIDStatusQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDBuildsBuildIDLogsQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['builds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'templates',
    '/templates/{templateID}/builds/{buildID}/logs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTemplatesTemplateIDBuildsBuildIDLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['builds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDBuildsBuildIDLogsQueryKey>
  >({
    queryKey: getTemplatesTemplateIDBuildsBuildIDLogsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .builds(params2)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDBuildsBuildIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['builds']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDBuildsBuildIDLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDBuildsBuildIDLogsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostTemplatesTagsMutationKey() {
  return ['templates', '/templates/tags', 'POST'] as const
}

export function getPostTemplatesTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.tags.post>[0]
      options?: Parameters<typeof client.templates.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTags<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.tags.post>[0]
            options?: Parameters<typeof client.templates.tags.post>[1]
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
    const mutationDefaults = getPostTemplatesTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteTemplatesTagsMutationKey() {
  return ['templates', '/templates/tags', 'DELETE'] as const
}

export function getDeleteTemplatesTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.tags.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.tags.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.tags.delete>[0]
      options?: Parameters<typeof client.templates.tags.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTemplatesTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteTemplatesTags<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.tags.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.tags.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.tags.delete>[0]
            options?: Parameters<typeof client.templates.tags.delete>[1]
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
    const mutationDefaults = getDeleteTemplatesTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDTagsQueryKey(params: Parameters<typeof client.templates>[0]) {
  return ['templates', '/templates/{templateID}/tags', params] as const
}

export function getTemplatesTemplateIDTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDTagsQueryKey>
  >({
    queryKey: getTemplatesTemplateIDTagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDTagsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDTagsGroupsQueryKey(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['tags']['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}/tags/groups', params, keyArgs] as const
}

export function getTemplatesTemplateIDTagsGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['tags']['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDTagsGroupsQueryKey>
  >({
    queryKey: getTemplatesTemplateIDTagsGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .tags.groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDTagsGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDTagsGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['tags']['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDTagsGroupsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDTagsCountQueryKey(
  params: Parameters<typeof client.templates>[0],
) {
  return ['templates', '/templates/{templateID}/tags/count', params] as const
}

export function getTemplatesTemplateIDTagsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options?: Parameters<ReturnType<typeof client.templates>['tags']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDTagsCountQueryKey>
  >({
    queryKey: getTemplatesTemplateIDTagsCountQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .tags.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDTagsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDTagsCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['tags']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDTagsCountQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDTagsExistsQueryKey(
  params: Parameters<typeof client.templates>[0],
  options: Parameters<ReturnType<typeof client.templates>['tags']['exists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}/tags/exists', params, keyArgs] as const
}

export function getTemplatesTemplateIDTagsExistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  options: Parameters<ReturnType<typeof client.templates>['tags']['exists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDTagsExistsQueryKey>
  >({
    queryKey: getTemplatesTemplateIDTagsExistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .tags.exists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDTagsExists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDTagsExistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.templates>['tags']['exists']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getTemplatesTemplateIDTagsExistsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesTemplateIDTagsTagAssignmentsQueryKey(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'templates',
    '/templates/{templateID}/tags/{tag}/assignments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getTemplatesTemplateIDTagsTagAssignmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates>[0],
  params2: Parameters<ReturnType<typeof client.templates>['tags']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesTemplateIDTagsTagAssignmentsQueryKey>
  >({
    queryKey: getTemplatesTemplateIDTagsTagAssignmentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .templates(params)
        .tags(params2)
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesTemplateIDTagsTagAssignments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates>[0],
  params2: () => Parameters<ReturnType<typeof client.templates>['tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesTemplateIDTagsTagAssignmentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesTemplateIDTagsTagAssignmentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTemplatesAliasesAliasQueryKey(
  params: Parameters<typeof client.templates.aliases>[0],
) {
  return ['templates', '/templates/aliases/{alias}', params] as const
}

export function getTemplatesAliasesAliasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.templates.aliases>[0],
  options?: Parameters<ReturnType<typeof client.templates.aliases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTemplatesAliasesAliasQueryKey>
  >({
    queryKey: getTemplatesAliasesAliasQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.templates
        .aliases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTemplatesAliasesAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.templates.aliases>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTemplatesAliasesAliasQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates.aliases>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTemplatesAliasesAliasQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getNodesQueryKey(options?: Parameters<typeof client.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes', keyArgs] as const
}

export function getNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesQueryKey>
  >({
    queryKey: getNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNodesNodeIDQueryKey(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/{nodeID}', params, keyArgs] as const
}

export function getNodesNodeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIDQueryKey>
  >({
    queryKey: getNodesNodeIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNodesNodeIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostNodesNodeIDMutationKey() {
  return ['nodes', '/nodes/{nodeID}', 'POST'] as const
}

export function getPostNodesNodeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNodesNodeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.nodes>['post']>[0]
            options?: Parameters<ReturnType<typeof client.nodes>['post']>[1]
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
    const mutationDefaults = getPostNodesNodeIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getNodesNodeIDSandboxesQueryKey(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['sandboxes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/{nodeID}/sandboxes', params, keyArgs] as const
}

export function getNodesNodeIDSandboxesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['sandboxes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIDSandboxesQueryKey>
  >({
    queryKey: getNodesNodeIDSandboxesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .sandboxes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createNodesNodeIDSandboxes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.nodes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getNodesNodeIDSandboxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['sandboxes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getNodesNodeIDSandboxesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAdminTeamsTeamIDSandboxesKillMutationKey() {
  return ['admin', '/admin/teams/{teamID}/sandboxes/kill', 'POST'] as const
}

export function getPostAdminTeamsTeamIDSandboxesKillMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsTeamIDSandboxesKillMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.teams(params).sandboxes.kill.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTeamsTeamIDSandboxesKill<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']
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
    const mutationDefaults = getPostAdminTeamsTeamIDSandboxesKillMutationOptions<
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

export function getAdminSandboxesRunningCountsQueryKey() {
  return ['admin', '/admin/sandboxes/running-counts'] as const
}

export function getAdminSandboxesRunningCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin.sandboxes)['running-counts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSandboxesRunningCountsQueryKey>
  >({
    queryKey: getAdminSandboxesRunningCountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.sandboxes['running-counts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAdminSandboxesRunningCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminSandboxesRunningCountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.sandboxes)['running-counts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAdminSandboxesRunningCountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAdminSandboxesSandboxIDQueryKey(
  params: Parameters<typeof client.admin.sandboxes>[0],
) {
  return ['admin', '/admin/sandboxes/{sandboxID}', params] as const
}

export function getAdminSandboxesSandboxIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.admin.sandboxes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminSandboxesSandboxIDQueryKey>
  >({
    queryKey: getAdminSandboxesSandboxIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .sandboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminSandboxesSandboxID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminSandboxesSandboxIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sandboxes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminSandboxesSandboxIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUnstableAdminSandboxesSandboxIDOverviewQueryKey(
  params: Parameters<typeof client.unstable.admin.sandboxes>[0],
) {
  return ['unstable', '/unstable/admin/sandboxes/{sandboxID}/overview', params] as const
}

export function getUnstableAdminSandboxesSandboxIDOverviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.admin.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminSandboxesSandboxIDOverviewQueryKey>
  >({
    queryKey: getUnstableAdminSandboxesSandboxIDOverviewQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin
        .sandboxes(params)
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminSandboxesSandboxIDOverview<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.admin.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminSandboxesSandboxIDOverviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableAdminSandboxesSandboxIDOverviewQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getUnstableAdminSandboxesSandboxIDBuildsQueryKey(
  params: Parameters<typeof client.unstable.admin.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/admin/sandboxes/{sandboxID}/builds', params, keyArgs] as const
}

export function getUnstableAdminSandboxesSandboxIDBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.admin.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminSandboxesSandboxIDBuildsQueryKey>
  >({
    queryKey: getUnstableAdminSandboxesSandboxIDBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin
        .sandboxes(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminSandboxesSandboxIDBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.admin.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminSandboxesSandboxIDBuildsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableAdminSandboxesSandboxIDBuildsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostUnstableAdminSandboxesSandboxIDBuildsRestoreMutationKey() {
  return ['unstable', '/unstable/admin/sandboxes/{sandboxID}/builds/restore', 'POST'] as const
}

export function getPostUnstableAdminSandboxesSandboxIDBuildsRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.sandboxes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnstableAdminSandboxesSandboxIDBuildsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin
        .sandboxes(params)
        .builds.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnstableAdminSandboxesSandboxIDBuildsRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.sandboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']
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
    const mutationDefaults = getPostUnstableAdminSandboxesSandboxIDBuildsRestoreMutationOptions<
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

export function getPostAdminTeamsTeamIDBuildsCancelMutationKey() {
  return ['admin', '/admin/teams/{teamID}/builds/cancel', 'POST'] as const
}

export function getPostAdminTeamsTeamIDBuildsCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsTeamIDBuildsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.teams(params).builds.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTeamsTeamIDBuildsCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.admin.teams>['builds']['cancel']['post']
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
    const mutationDefaults = getPostAdminTeamsTeamIDBuildsCancelMutationOptions<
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

export function getAdminTeamsTeamIDApiKeysQueryKey(
  params: Parameters<typeof client.admin.teams>[0],
) {
  return ['admin', '/admin/teams/{teamID}/api-keys', params] as const
}

export function getAdminTeamsTeamIDApiKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.teams>[0],
  options?: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminTeamsTeamIDApiKeysQueryKey>
  >({
    queryKey: getAdminTeamsTeamIDApiKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .teams(params)
        ['api-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAdminTeamsTeamIDApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.admin.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAdminTeamsTeamIDApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAdminTeamsTeamIDApiKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostAdminTeamsTeamIDApiKeysMutationKey() {
  return ['admin', '/admin/teams/{teamID}/api-keys', 'POST'] as const
}

export function getPostAdminTeamsTeamIDApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTeamsTeamIDApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.teams(params)['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTeamsTeamIDApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['post']>[1]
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
    const mutationDefaults = getPostAdminTeamsTeamIDApiKeysMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteAdminTeamsTeamIDApiKeysApiKeyIDMutationKey() {
  return ['admin', '/admin/teams/{teamID}/api-keys/{apiKeyID}', 'DELETE'] as const
}

export function getDeleteAdminTeamsTeamIDApiKeysApiKeyIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.teams>[0],
  params2: Parameters<ReturnType<typeof client.admin.teams>['api-keys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAdminTeamsTeamIDApiKeysApiKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin
        .teams(params)
        ['api-keys'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAdminTeamsTeamIDApiKeysApiKeyID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.admin.teams>[0],
  params2: () => Parameters<ReturnType<typeof client.admin.teams>['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']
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
    const mutationDefaults = getDeleteAdminTeamsTeamIDApiKeysApiKeyIDMutationOptions<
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

export function getUnstableManagementTelemetryNamesQueryKey() {
  return ['unstable', '/unstable/management/telemetry/names'] as const
}

export function getUnstableManagementTelemetryNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.unstable.management.telemetry.names.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableManagementTelemetryNamesQueryKey>
  >({
    queryKey: getUnstableManagementTelemetryNamesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.management.telemetry.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableManagementTelemetryNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableManagementTelemetryNamesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.unstable.management.telemetry.names.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableManagementTelemetryNamesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteUnstableManagementClustersClusterIDMutationKey() {
  return ['unstable', '/unstable/management/clusters/{clusterID}', 'DELETE'] as const
}

export function getDeleteUnstableManagementClustersClusterIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.unstable.management.clusters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.management.clusters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUnstableManagementClustersClusterIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .clusters(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUnstableManagementClustersClusterID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.clusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.unstable.management.clusters>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.clusters>['delete']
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
    const mutationDefaults = getDeleteUnstableManagementClustersClusterIDMutationOptions<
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

export function getDeleteUnstableManagementClustersClusterIDRegistrationMutationKey() {
  return ['unstable', '/unstable/management/clusters/{clusterID}/registration', 'DELETE'] as const
}

export function getDeleteUnstableManagementClustersClusterIDRegistrationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['registration']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.unstable.management.clusters>['registration']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.unstable.management.clusters>['registration']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.management.clusters>['registration']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUnstableManagementClustersClusterIDRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .clusters(params)
        .registration.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUnstableManagementClustersClusterIDRegistration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['registration']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.clusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.unstable.management.clusters>['registration']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.unstable.management.clusters>['registration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.clusters>['registration']['delete']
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
    const mutationDefaults =
      getDeleteUnstableManagementClustersClusterIDRegistrationMutationOptions<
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

export function getUnstableManagementClustersClusterIDProjectsQueryKey(
  params: Parameters<typeof client.unstable.management.clusters>[0],
) {
  return ['unstable', '/unstable/management/clusters/{clusterID}/projects', params] as const
}

export function getUnstableManagementClustersClusterIDProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.management.clusters>[0],
  options?: Parameters<
    ReturnType<typeof client.unstable.management.clusters>['projects']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableManagementClustersClusterIDProjectsQueryKey>
  >({
    queryKey: getUnstableManagementClustersClusterIDProjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.management
        .clusters(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableManagementClustersClusterIDProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.management.clusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableManagementClustersClusterIDProjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.unstable.management.clusters>['projects']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableManagementClustersClusterIDProjectsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUnstableManagementClustersClusterIDDeletionMutationKey() {
  return ['unstable', '/unstable/management/clusters/{clusterID}/deletion', 'PUT'] as const
}

export function getPutUnstableManagementClustersClusterIDDeletionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['deletion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.clusters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.unstable.management.clusters>['deletion']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.unstable.management.clusters>['deletion']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.management.clusters>['deletion']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementClustersClusterIDDeletionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .clusters(params)
        .deletion.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementClustersClusterIDDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['deletion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.clusters>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.clusters>['deletion']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.unstable.management.clusters>['deletion']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.clusters>['deletion']['put']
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
    const mutationDefaults = getPutUnstableManagementClustersClusterIDDeletionMutationOptions<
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

export function getUnstableManagementClustersClusterIDDestroyReadinessQueryKey(
  params: Parameters<typeof client.unstable.management.clusters>[0],
) {
  return [
    'unstable',
    '/unstable/management/clusters/{clusterID}/destroy-readiness',
    params,
  ] as const
}

export function getUnstableManagementClustersClusterIDDestroyReadinessQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.management.clusters>[0],
  options?: Parameters<
    ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableManagementClustersClusterIDDestroyReadinessQueryKey>
  >({
    queryKey: getUnstableManagementClustersClusterIDDestroyReadinessQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.management
        .clusters(params)
        ['destroy-readiness'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableManagementClustersClusterIDDestroyReadiness<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.management.clusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableManagementClustersClusterIDDestroyReadinessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableManagementClustersClusterIDDestroyReadinessQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutUnstableManagementProjectsProjectIDMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unstable.management.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.management.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementProjectsProjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementProjectsProjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.unstable.management.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.unstable.management.projects>['put']>[1]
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
    const mutationDefaults = getPutUnstableManagementProjectsProjectIDMutationOptions<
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

export function getDeleteUnstableManagementProjectsProjectIDMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}', 'DELETE'] as const
}

export function getDeleteUnstableManagementProjectsProjectIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.unstable.management.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.management.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUnstableManagementProjectsProjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .projects(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUnstableManagementProjectsProjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.unstable.management.projects>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.projects>['delete']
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
    const mutationDefaults = getDeleteUnstableManagementProjectsProjectIDMutationOptions<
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

export function getPutUnstableManagementProjectsProjectIDMembersUserIDMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}/members/{userID}', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDMembersUserIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.unstable.management.projects>[0],
  params2: Parameters<ReturnType<typeof client.unstable.management.projects>['members']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementProjectsProjectIDMembersUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .projects(params)
        .members(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementProjectsProjectIDMembersUserID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  params2: () => Parameters<ReturnType<typeof client.unstable.management.projects>['members']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.unstable.management.projects>['members']>['put']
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
    const mutationDefaults = getPutUnstableManagementProjectsProjectIDMembersUserIDMutationOptions<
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

export function getPutUnstableManagementProjectsProjectIDLimitsMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}/limits', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['limits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['limits']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unstable.management.projects>['limits']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.management.projects>['limits']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementProjectsProjectIDLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .projects(params)
        .limits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementProjectsProjectIDLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['limits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.projects>['limits']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.management.projects>['limits']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.projects>['limits']['put']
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
    const mutationDefaults = getPutUnstableManagementProjectsProjectIDLimitsMutationOptions<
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

export function getPutUnstableManagementProjectsProjectIDSettingsMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}/settings', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.unstable.management.projects>['settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unstable.management.projects>['settings']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.management.projects>['settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementProjectsProjectIDSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .projects(params)
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementProjectsProjectIDSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.projects>['settings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.management.projects>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.projects>['settings']['put']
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
    const mutationDefaults = getPutUnstableManagementProjectsProjectIDSettingsMutationOptions<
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

export function getPutUnstableManagementProjectsProjectIDBlockMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}/block', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDBlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['block']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['block']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unstable.management.projects>['block']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.management.projects>['block']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementProjectsProjectIDBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .projects(params)
        .block.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementProjectsProjectIDBlock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['block']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.projects>['block']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.management.projects>['block']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.projects>['block']['put']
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
    const mutationDefaults = getPutUnstableManagementProjectsProjectIDBlockMutationOptions<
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

export function getPutUnstableManagementProjectsProjectIDBanMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}/ban', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDBanMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['ban']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.management.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['ban']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unstable.management.projects>['ban']['put']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.management.projects>['ban']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableManagementProjectsProjectIDBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.management
        .projects(params)
        .ban.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableManagementProjectsProjectIDBan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['ban']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.management.projects>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.projects>['ban']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.management.projects>['ban']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.management.projects>['ban']['put']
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
    const mutationDefaults = getPutUnstableManagementProjectsProjectIDBanMutationOptions<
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

export function getPostUnstableAdminTeamsQueryMutationKey() {
  return ['unstable', '/unstable/admin/teams/query', 'POST'] as const
}

export function getPostUnstableAdminTeamsQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.teams.query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.teams.query.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unstable.admin.teams.query.post>[0]
      options?: Parameters<typeof client.unstable.admin.teams.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnstableAdminTeamsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.teams.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnstableAdminTeamsQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.teams.query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.teams.query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unstable.admin.teams.query.post>[0]
            options?: Parameters<typeof client.unstable.admin.teams.query.post>[1]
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
    const mutationDefaults = getPostUnstableAdminTeamsQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnstableAdminTeamsBansMutationKey() {
  return ['unstable', '/unstable/admin/teams/bans', 'POST'] as const
}

export function getPostUnstableAdminTeamsBansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.teams.bans.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.teams.bans.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unstable.admin.teams.bans.post>[0]
      options?: Parameters<typeof client.unstable.admin.teams.bans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnstableAdminTeamsBansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.teams.bans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnstableAdminTeamsBans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.teams.bans.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.teams.bans.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unstable.admin.teams.bans.post>[0]
            options?: Parameters<typeof client.unstable.admin.teams.bans.post>[1]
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
    const mutationDefaults = getPostUnstableAdminTeamsBansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUnstableAdminTeamsTeamIDQueryKey(
  params: Parameters<typeof client.unstable.admin.teams>[0],
) {
  return ['unstable', '/unstable/admin/teams/{teamID}', params] as const
}

export function getUnstableAdminTeamsTeamIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.admin.teams>[0],
  options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminTeamsTeamIDQueryKey>
  >({
    queryKey: getUnstableAdminTeamsTeamIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminTeamsTeamID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.admin.teams>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminTeamsTeamIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableAdminTeamsTeamIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutUnstableAdminTeamsTeamIDSchedulingLabelsMutationKey() {
  return ['unstable', '/unstable/admin/teams/{teamID}/scheduling-labels', 'PUT'] as const
}

export function getPutUnstableAdminTeamsTeamIDSchedulingLabelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableAdminTeamsTeamIDSchedulingLabelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin
        .teams(params)
        ['scheduling-labels'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableAdminTeamsTeamIDSchedulingLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']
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
    const mutationDefaults = getPutUnstableAdminTeamsTeamIDSchedulingLabelsMutationOptions<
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

export function getPutUnstableAdminTeamsTeamIDBanMutationKey() {
  return ['unstable', '/unstable/admin/teams/{teamID}/ban', 'PUT'] as const
}

export function getPutUnstableAdminTeamsTeamIDBanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUnstableAdminTeamsTeamIDBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.teams(params).ban.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutUnstableAdminTeamsTeamIDBan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>[0]
            options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>[1]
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
    const mutationDefaults = getPutUnstableAdminTeamsTeamIDBanMutationOptions<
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

export function getDeleteUnstableAdminTeamsTeamIDBanMutationKey() {
  return ['unstable', '/unstable/admin/teams/{teamID}/ban', 'DELETE'] as const
}

export function getDeleteUnstableAdminTeamsTeamIDBanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUnstableAdminTeamsTeamIDBanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.teams(params).ban.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUnstableAdminTeamsTeamIDBan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.teams>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>[1]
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
    const mutationDefaults = getDeleteUnstableAdminTeamsTeamIDBanMutationOptions<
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

export function getUnstableAdminClustersTeamCountsQueryKey() {
  return ['unstable', '/unstable/admin/clusters/team-counts'] as const
}

export function getUnstableAdminClustersTeamCountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.unstable.admin.clusters)['team-counts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminClustersTeamCountsQueryKey>
  >({
    queryKey: getUnstableAdminClustersTeamCountsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin.clusters['team-counts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminClustersTeamCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminClustersTeamCountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.unstable.admin.clusters)['team-counts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableAdminClustersTeamCountsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUnstableAdminClustersClusterIDTeamsQueryKey(
  params: Parameters<typeof client.unstable.admin.clusters>[0],
  options?: Parameters<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/admin/clusters/{clusterID}/teams', params, keyArgs] as const
}

export function getUnstableAdminClustersClusterIDTeamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.unstable.admin.clusters>[0],
  options?: Parameters<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminClustersClusterIDTeamsQueryKey>
  >({
    queryKey: getUnstableAdminClustersClusterIDTeamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin
        .clusters(params)
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminClustersClusterIDTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.unstable.admin.clusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminClustersClusterIDTeamsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getUnstableAdminClustersClusterIDTeamsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getUnstableAdminTemplatesAliasesQueryKey(
  options: Parameters<typeof client.unstable.admin.templates.aliases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/admin/templates/aliases', keyArgs] as const
}

export function getUnstableAdminTemplatesAliasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.unstable.admin.templates.aliases.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminTemplatesAliasesQueryKey>
  >({
    queryKey: getUnstableAdminTemplatesAliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin.templates.aliases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminTemplatesAliases<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminTemplatesAliasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.unstable.admin.templates.aliases.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUnstableAdminTemplatesAliasesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostUnstableAdminTemplatesAliasesMutationKey() {
  return ['unstable', '/unstable/admin/templates/aliases', 'POST'] as const
}

export function getPostUnstableAdminTemplatesAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unstable.admin.templates.aliases.post>[0]
      options?: Parameters<typeof client.unstable.admin.templates.aliases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnstableAdminTemplatesAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.templates.aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnstableAdminTemplatesAliases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unstable.admin.templates.aliases.post>[0]
            options?: Parameters<typeof client.unstable.admin.templates.aliases.post>[1]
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
    const mutationDefaults = getPostUnstableAdminTemplatesAliasesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUnstableAdminTemplatesAliasesResolveMutationKey() {
  return ['unstable', '/unstable/admin/templates/aliases/resolve', 'POST'] as const
}

export function getPostUnstableAdminTemplatesAliasesResolveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.resolve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.resolve.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unstable.admin.templates.aliases.resolve.post>[0]
      options?: Parameters<typeof client.unstable.admin.templates.aliases.resolve.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnstableAdminTemplatesAliasesResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.templates.aliases.resolve.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostUnstableAdminTemplatesAliasesResolve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.resolve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.resolve.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unstable.admin.templates.aliases.resolve.post>[0]
            options?: Parameters<typeof client.unstable.admin.templates.aliases.resolve.post>[1]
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
    const mutationDefaults = getPostUnstableAdminTemplatesAliasesResolveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUnstableAdminTemplatesAliasesAliasIDMutationKey() {
  return ['unstable', '/unstable/admin/templates/aliases/{aliasID}', 'DELETE'] as const
}

export function getDeleteUnstableAdminTemplatesAliasesAliasIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.templates.aliases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUnstableAdminTemplatesAliasesAliasIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.templates
        .aliases(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUnstableAdminTemplatesAliasesAliasID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.templates.aliases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.unstable.admin.templates.aliases>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.admin.templates.aliases>['delete']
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
    const mutationDefaults = getDeleteUnstableAdminTemplatesAliasesAliasIDMutationOptions<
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

export function getPostUnstableAdminTemplatesDefaultsMutationKey() {
  return ['unstable', '/unstable/admin/templates/defaults', 'POST'] as const
}

export function getPostUnstableAdminTemplatesDefaultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.defaults.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.templates.defaults.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.unstable.admin.templates.defaults.post>[0]
      options?: Parameters<typeof client.unstable.admin.templates.defaults.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnstableAdminTemplatesDefaultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.templates.defaults.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUnstableAdminTemplatesDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.defaults.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.defaults.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.unstable.admin.templates.defaults.post>[0]
            options?: Parameters<typeof client.unstable.admin.templates.defaults.post>[1]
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
    const mutationDefaults = getPostUnstableAdminTemplatesDefaultsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteUnstableAdminTemplatesDefaultsTemplateIDMutationKey() {
  return ['unstable', '/unstable/admin/templates/defaults/{templateID}', 'DELETE'] as const
}

export function getDeleteUnstableAdminTemplatesDefaultsTemplateIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.templates.defaults>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUnstableAdminTemplatesDefaultsTemplateIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.templates
        .defaults(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteUnstableAdminTemplatesDefaultsTemplateID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.templates.defaults>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.unstable.admin.templates.defaults>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.admin.templates.defaults>['delete']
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
    const mutationDefaults = getDeleteUnstableAdminTemplatesDefaultsTemplateIDMutationOptions<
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

export function getPatchUnstableAdminTemplatesDefaultsTemplateIDMutationKey() {
  return ['unstable', '/unstable/admin/templates/defaults/{templateID}', 'PATCH'] as const
}

export function getPatchUnstableAdminTemplatesDefaultsTemplateIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.unstable.admin.templates.defaults>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUnstableAdminTemplatesDefaultsTemplateIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unstable.admin.templates
        .defaults(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUnstableAdminTemplatesDefaultsTemplateID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.unstable.admin.templates.defaults>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.unstable.admin.templates.defaults>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.unstable.admin.templates.defaults>['patch']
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
    const mutationDefaults = getPatchUnstableAdminTemplatesDefaultsTemplateIDMutationOptions<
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

export function getUnstableAdminTemplatesLookupQueryKey(
  options: Parameters<typeof client.unstable.admin.templates.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/admin/templates/lookup', keyArgs] as const
}

export function getUnstableAdminTemplatesLookupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.unstable.admin.templates.lookup.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUnstableAdminTemplatesLookupQueryKey>
  >({
    queryKey: getUnstableAdminTemplatesLookupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.unstable.admin.templates.lookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createUnstableAdminTemplatesLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUnstableAdminTemplatesLookupQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.unstable.admin.templates.lookup.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getUnstableAdminTemplatesLookupQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiKeysQueryKey() {
  return ['api-keys', '/api-keys'] as const
}

export function getApiKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['api-keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiKeysQueryKey>
  >({
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiKeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiKeysMutationKey() {
  return ['api-keys', '/api-keys', 'POST'] as const
}

export function getPostApiKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['api-keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['api-keys']['post']>[0]
      options?: Parameters<(typeof client)['api-keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['api-keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['api-keys']['post']>[0]
            options?: Parameters<(typeof client)['api-keys']['post']>[1]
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
    const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiKeysApiKeyIDMutationKey() {
  return ['api-keys', '/api-keys/{apiKeyID}', 'DELETE'] as const
}

export function getDeleteApiKeysApiKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiKeysApiKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiKeysApiKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['delete']>[1]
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
    const mutationDefaults = getDeleteApiKeysApiKeyIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiKeysApiKeyIDMutationKey() {
  return ['api-keys', '/api-keys/{apiKeyID}', 'PATCH'] as const
}

export function getPatchApiKeysApiKeyIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['api-keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiKeysApiKeyIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['api-keys'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiKeysApiKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['api-keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['api-keys']>['patch']>[1]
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
    const mutationDefaults = getPatchApiKeysApiKeyIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVolumesQueryKey() {
  return ['volumes', '/volumes'] as const
}

export function getVolumesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(options?: Parameters<typeof client.volumes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesQueryKey>
  >({
    queryKey: getVolumesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getVolumesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVolumesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostVolumesMutationKey() {
  return ['volumes', '/volumes', 'POST'] as const
}

export function getPostVolumesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.volumes.post>[0]
      options?: Parameters<typeof client.volumes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.volumes.post>[0]
            options?: Parameters<typeof client.volumes.post>[1]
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
    const mutationDefaults = getPostVolumesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getVolumesVolumeIDQueryKey(params: Parameters<typeof client.volumes>[0]) {
  return ['volumes', '/volumes/{volumeID}', params] as const
}

export function getVolumesVolumeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volumes>[0],
  options?: Parameters<ReturnType<typeof client.volumes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesVolumeIDQueryKey>
  >({
    queryKey: getVolumesVolumeIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .volumes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createVolumesVolumeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.volumes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getVolumesVolumeIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVolumesVolumeIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteVolumesVolumeIDMutationKey() {
  return ['volumes', '/volumes/{volumeID}', 'DELETE'] as const
}

export function getDeleteVolumesVolumeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.volumes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVolumesVolumeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteVolumesVolumeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.volumes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.volumes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.volumes>['delete']>[1]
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
    const mutationDefaults = getDeleteVolumesVolumeIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecretsQueryKey(options?: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function getSecretsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options?: Parameters<typeof client.secrets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsQueryKey>
  >({
    queryKey: getSecretsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSecretsMutationKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function getPostSecretsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secrets.post>[0]
      options?: Parameters<typeof client.secrets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secrets.post>[0]
            options?: Parameters<typeof client.secrets.post>[1]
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
    const mutationDefaults = getPostSecretsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSecretsSecretIDQueryKey(params: Parameters<typeof client.secrets>[0]) {
  return ['secrets', '/secrets/{secretID}', params] as const
}

export function getSecretsSecretIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: Parameters<ReturnType<typeof client.secrets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretsSecretIDQueryKey>
  >({
    queryKey: getSecretsSecretIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .secrets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSecretsSecretID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSecretsSecretIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSecretsSecretIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostSecretsSecretIDMutationKey() {
  return ['secrets', '/secrets/{secretID}', 'POST'] as const
}

export function getPostSecretsSecretIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.secrets>['post']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretsSecretIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSecretsSecretID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.secrets>['post']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['post']>[1]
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
    const mutationDefaults = getPostSecretsSecretIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSecretsSecretIDMutationKey() {
  return ['secrets', '/secrets/{secretID}', 'DELETE'] as const
}

export function getDeleteSecretsSecretIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secrets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretsSecretIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secrets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSecretsSecretID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.secrets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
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
    const mutationDefaults = getDeleteSecretsSecretIDMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getClustersClusterIDRigsQueryKey(params: Parameters<typeof client.clusters>[0]) {
  return ['clusters', '/clusters/{clusterID}/rigs', params] as const
}

export function getClustersClusterIDRigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  options?: Parameters<ReturnType<typeof client.clusters>['rigs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIDRigsQueryKey>
  >({
    queryKey: getClustersClusterIDRigsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .rigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClustersClusterIDRigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clusters>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClustersClusterIDRigsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['rigs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClustersClusterIDRigsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutClustersClusterIDRigsRigIDCapacityMutationKey() {
  return ['clusters', '/clusters/{clusterID}/rigs/{rigID}/capacity', 'PUT'] as const
}

export function getPutClustersClusterIDRigsRigIDCapacityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutClustersClusterIDRigsRigIDCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .rigs(params2)
        .capacity.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutClustersClusterIDRigsRigIDCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']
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
    const mutationDefaults = getPutClustersClusterIDRigsRigIDCapacityMutationOptions<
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

export function getDeleteClustersClusterIDRigsInstancesInstanceIDMutationKey() {
  return ['clusters', '/clusters/{clusterID}/rigs/instances/{instanceID}', 'DELETE'] as const
}

export function getDeleteClustersClusterIDRigsInstancesInstanceIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['rigs']['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteClustersClusterIDRigsInstancesInstanceIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .clusters(params)
        .rigs.instances(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteClustersClusterIDRigsInstancesInstanceID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.clusters>['rigs']['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']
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
    const mutationDefaults = getDeleteClustersClusterIDRigsInstancesInstanceIDMutationOptions<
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

export function getClustersClusterIDRigsRigIDInstancesQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
) {
  return ['clusters', '/clusters/{clusterID}/rigs/{rigID}/instances', params, params2] as const
}

export function getClustersClusterIDRigsRigIDInstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIDRigsRigIDInstancesQueryKey>
  >({
    queryKey: getClustersClusterIDRigsRigIDInstancesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .rigs(params2)
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClustersClusterIDRigsRigIDInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClustersClusterIDRigsRigIDInstancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClustersClusterIDRigsRigIDInstancesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getClustersClusterIDRigsRigIDErrorsQueryKey(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{clusterID}/rigs/{rigID}/errors',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getClustersClusterIDRigsRigIDErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clusters>[0],
  params2: Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClustersClusterIDRigsRigIDErrorsQueryKey>
  >({
    queryKey: getClustersClusterIDRigsRigIDErrorsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clusters(params)
        .rigs(params2)
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createClustersClusterIDRigsRigIDErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.clusters>[0],
  params2: () => Parameters<ReturnType<typeof client.clusters>['rigs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getClustersClusterIDRigsRigIDErrorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClustersClusterIDRigsRigIDErrorsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getEventsSandboxesSandboxIDQueryKey(
  params: Parameters<typeof client.events.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.events.sandboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/sandboxes/{sandboxID}', params, keyArgs] as const
}

export function getEventsSandboxesSandboxIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.sandboxes>[0],
  options?: Parameters<ReturnType<typeof client.events.sandboxes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsSandboxesSandboxIDQueryKey>
  >({
    queryKey: getEventsSandboxesSandboxIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events
        .sandboxes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsSandboxesSandboxID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events.sandboxes>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsSandboxesSandboxIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.sandboxes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsSandboxesSandboxIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEventsSandboxesQueryKey(
  options?: Parameters<typeof client.events.sandboxes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/sandboxes', keyArgs] as const
}

export function getEventsSandboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.sandboxes.get>>['error'], null>,
>(options?: Parameters<typeof client.events.sandboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsSandboxesQueryKey>
  >({
    queryKey: getEventsSandboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.sandboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.sandboxes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsSandboxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.sandboxes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsSandboxesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEventsWebhooksQueryKey() {
  return ['events', '/events/webhooks'] as const
}

export function getEventsWebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.events.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEventsWebhooksQueryKey>
  >({
    queryKey: getEventsWebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEventsWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEventsWebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEventsWebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEventsWebhooksMutationKey() {
  return ['events', '/events/webhooks', 'POST'] as const
}

export function getPostEventsWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.events.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.events.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.events.webhooks.post>[0]
      options?: Parameters<typeof client.events.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEventsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.events.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.webhooks.post>[0]
            options?: Parameters<typeof client.events.webhooks.post>[1]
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
    const mutationDefaults = getPostEventsWebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEventsWebhooksWebhookIDQueryKey(
  params: Parameters<typeof client.events.webhooks>[0],
) {
  return ['events', '/events/webhooks/{webhookID}', params] as const
}

export function getEventsWebhooksWebhookIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.events.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsWebhooksWebhookIDQueryKey>
  >({
    queryKey: getEventsWebhooksWebhookIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsWebhooksWebhookID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsWebhooksWebhookIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsWebhooksWebhookIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteEventsWebhooksWebhookIDMutationKey() {
  return ['events', '/events/webhooks/{webhookID}', 'DELETE'] as const
}

export function getDeleteEventsWebhooksWebhookIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.events.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.events.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsWebhooksWebhookIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEventsWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.events.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.events.webhooks>['delete']>[1]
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
    const mutationDefaults = getDeleteEventsWebhooksWebhookIDMutationOptions<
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

export function getPatchEventsWebhooksWebhookIDMutationKey() {
  return ['events', '/events/webhooks/{webhookID}', 'PATCH'] as const
}

export function getPatchEventsWebhooksWebhookIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.events.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.events.webhooks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.events.webhooks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEventsWebhooksWebhookIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events.webhooks(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchEventsWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.events.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.events.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.events.webhooks>['patch']>[1]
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
    const mutationDefaults = getPatchEventsWebhooksWebhookIDMutationOptions<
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

export function getEventsWebhooksWebhookIDDeliveriesQueryKey(
  params: Parameters<typeof client.events.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.events.webhooks>['deliveries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/webhooks/{webhookID}/deliveries', params, keyArgs] as const
}

export function getEventsWebhooksWebhookIDDeliveriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.events.webhooks>['deliveries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsWebhooksWebhookIDDeliveriesQueryKey>
  >({
    queryKey: getEventsWebhooksWebhookIDDeliveriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events
        .webhooks(params)
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsWebhooksWebhookIDDeliveries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsWebhooksWebhookIDDeliveriesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.webhooks>['deliveries']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsWebhooksWebhookIDDeliveriesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getEventsWebhooksWebhookIDStatsQueryKey(
  params: Parameters<typeof client.events.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.events.webhooks>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/webhooks/{webhookID}/stats', params, keyArgs] as const
}

export function getEventsWebhooksWebhookIDStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.events.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.events.webhooks>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsWebhooksWebhookIDStatsQueryKey>
  >({
    queryKey: getEventsWebhooksWebhookIDStatsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events
        .webhooks(params)
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEventsWebhooksWebhookIDStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.events.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEventsWebhooksWebhookIDStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.webhooks>['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEventsWebhooksWebhookIDStatsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
