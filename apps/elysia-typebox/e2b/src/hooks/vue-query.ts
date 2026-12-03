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

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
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

export function getTeamsTeamIDMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamID}/metrics', toValue(params), keyArgs] as const
}

export function getTeamsTeamIDMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIDMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamIDMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIDMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.teams>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIDMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTeamsTeamIDMetricsMaxQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options: Parameters<ReturnType<typeof client.teams>['metrics']['max']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['teams', '/teams/{teamID}/metrics/max', toValue(params), keyArgs] as const
}

export function getTeamsTeamIDMetricsMaxQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options: Parameters<ReturnType<typeof client.teams>['metrics']['max']['get']>[0],
) {
  return {
    queryKey: computed(() => getTeamsTeamIDMetricsMaxQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .teams(toValue(params))
        .metrics.max.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTeamsTeamIDMetricsMax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.teams>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.teams>['metrics']['max']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTeamsTeamIDMetricsMaxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.teams>['metrics']['max']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTeamsTeamIDMetricsMaxQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .teams(toValue(params))
          .metrics.max.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableTeamsTeamIDStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.teams>[0]>,
) {
  return ['unstable', '/unstable/teams/{teamID}/status', toValue(params)] as const
}

export function getUnstableTeamsTeamIDStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.teams>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableTeamsTeamIDStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable
        .teams(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableTeamsTeamIDStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableTeamsTeamIDStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.teams>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableTeamsTeamIDStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable
          .teams(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableTeamsTeamIDLimitsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.teams>[0]>,
) {
  return ['unstable', '/unstable/teams/{teamID}/limits', toValue(params)] as const
}

export function getUnstableTeamsTeamIDLimitsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.teams>['limits']['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableTeamsTeamIDLimitsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable
        .teams(toValue(params))
        .limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableTeamsTeamIDLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.teams>['limits']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableTeamsTeamIDLimitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.teams>['limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableTeamsTeamIDLimitsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable
          .teams(toValue(params))
          .limits.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxesQueryKey(options?: Parameters<typeof client.sandboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes', keyArgs] as const
}

export function getSandboxesQueryOptions(options?: Parameters<typeof client.sandboxes.get>[0]) {
  return {
    queryKey: getSandboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sandboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getSandboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sandboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandboxes.get({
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

export function usePostSandboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sandboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sandboxes.post>[0]
            options?: Parameters<typeof client.sandboxes.post>[1]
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
  const mutationDefaults = getPostSandboxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SandboxesQueryKey(options?: Parameters<typeof client.v2.sandboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sandboxes', keyArgs] as const
}

export function getV2SandboxesQueryOptions(
  options?: Parameters<typeof client.v2.sandboxes.get>[0],
) {
  return {
    queryKey: getV2SandboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.sandboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Sandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sandboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.sandboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SandboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sandboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SandboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.sandboxes.get({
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

export function usePostV2Sandboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sandboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sandboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.sandboxes.post>[0]
            options?: Parameters<typeof client.v2.sandboxes.post>[1]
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
  const mutationDefaults = getPostV2SandboxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSandboxesMetricsQueryKey(
  options: Parameters<typeof client.sandboxes.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/metrics', keyArgs] as const
}

export function getSandboxesMetricsQueryOptions(
  options: Parameters<typeof client.sandboxes.metrics.get>[0],
) {
  return {
    queryKey: getSandboxesMetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sandboxes.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxesMetrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.sandboxes.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sandboxes.metrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sandboxes.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sandboxes.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sandboxes.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSandboxesMetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sandboxes.metrics.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxesSandboxIDLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxID}/logs', toValue(params), keyArgs] as const
}

export function getSandboxesSandboxIDLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxesSandboxIDLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandboxes(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxesSandboxIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesSandboxIDLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxesSandboxIDLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandboxes(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SandboxesSandboxIDLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.sandboxes>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sandboxes/{sandboxID}/logs', toValue(params), keyArgs] as const
}

export function getV2SandboxesSandboxIDLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.sandboxes>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SandboxesSandboxIDLogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .sandboxes(toValue(params))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SandboxesSandboxIDLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SandboxesSandboxIDLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sandboxes>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SandboxesSandboxIDLogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .sandboxes(toValue(params))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSandboxesSandboxIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
) {
  return ['sandboxes', '/sandboxes/{sandboxID}', toValue(params)] as const
}

export function getSandboxesSandboxIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxesSandboxIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxesSandboxID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesSandboxIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxesSandboxIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSandboxesSandboxID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSandboxesSandboxIDMutationOptions<TError, TOnMutateResult>(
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

export function getSandboxesSandboxIDMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sandboxes', '/sandboxes/{sandboxID}/metrics', toValue(params), keyArgs] as const
}

export function getSandboxesSandboxIDMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.sandboxes>['metrics']['get']>[0],
) {
  return {
    queryKey: computed(() => getSandboxesSandboxIDMetricsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sandboxes(toValue(params))
        .metrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSandboxesSandboxIDMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sandboxes>['metrics']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSandboxesSandboxIDMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sandboxes>['metrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSandboxesSandboxIDMetricsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sandboxes(toValue(params))
          .metrics.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableSandboxesSandboxIDRecordQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.sandboxes>[0]>,
) {
  return ['unstable', '/unstable/sandboxes/{sandboxID}/record', toValue(params)] as const
}

export function getUnstableSandboxesSandboxIDRecordQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.sandboxes>['record']['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableSandboxesSandboxIDRecordQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable
        .sandboxes(toValue(params))
        .record.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableSandboxesSandboxIDRecord<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.sandboxes>['record']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableSandboxesSandboxIDRecordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.sandboxes>['record']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableSandboxesSandboxIDRecordQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable
          .sandboxes(toValue(params))
          .record.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDPauseMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxesSandboxIDResumeMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/resume', 'POST'] as const
}

export function getPostSandboxesSandboxIDResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDResumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxesSandboxIDForkMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/fork', 'POST'] as const
}

export function getPostSandboxesSandboxIDForkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDForkMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxesSandboxIDConnectMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/connect', 'POST'] as const
}

export function getPostSandboxesSandboxIDConnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDConnectMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SandboxesSandboxIDConnectMutationKey() {
  return ['v2', '/v2/sandboxes/{sandboxID}/connect', 'POST'] as const
}

export function getPostV2SandboxesSandboxIDConnectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.sandboxes>[0]>) {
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
      const { data, error } = await client.v2.sandboxes(toValue(params)).connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SandboxesSandboxIDConnect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sandboxes>['connect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SandboxesSandboxIDConnectMutationOptions<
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

export function getPostSandboxesSandboxIDTimeoutMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/timeout', 'POST'] as const
}

export function getPostSandboxesSandboxIDTimeoutMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['timeout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).timeout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDTimeout<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['timeout']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDTimeoutMutationOptions<TError, TOnMutateResult>(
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

export function getPutSandboxesSandboxIDPausedRetentionMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/paused-retention', 'PUT'] as const
}

export function getPutSandboxesSandboxIDPausedRetentionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['paused-retention']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client
        .sandboxes(toValue(params))
        ['paused-retention'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSandboxesSandboxIDPausedRetention<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['paused-retention']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSandboxesSandboxIDPausedRetentionMutationOptions<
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

export function getPutSandboxesSandboxIDNetworkMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/network', 'PUT'] as const
}

export function getPutSandboxesSandboxIDNetworkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['network']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).network.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSandboxesSandboxIDNetwork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['network']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSandboxesSandboxIDNetworkMutationOptions<TError, TOnMutateResult>(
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

export function getPostSandboxesSandboxIDRefreshesMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/refreshes', 'POST'] as const
}

export function getPostSandboxesSandboxIDRefreshesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['refreshes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).refreshes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDRefreshes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['refreshes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDRefreshesMutationOptions<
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

export function getPostSandboxesSandboxIDSnapshotsMutationKey() {
  return ['sandboxes', '/sandboxes/{sandboxID}/snapshots', 'POST'] as const
}

export function getPostSandboxesSandboxIDSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>) {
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
      const { data, error } = await client.sandboxes(toValue(params)).snapshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSandboxesSandboxIDSnapshots<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sandboxes>['snapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSandboxesSandboxIDSnapshotsMutationOptions<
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

export function getSnapshotsQueryKey(options?: Parameters<typeof client.snapshots.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['snapshots', '/snapshots', keyArgs] as const
}

export function getSnapshotsQueryOptions(options?: Parameters<typeof client.snapshots.get>[0]) {
  return {
    queryKey: getSnapshotsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.snapshots.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSnapshots<
  TData = Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.snapshots.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.snapshots.get>>, { error: null }>['data'],
          ReturnType<typeof getSnapshotsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.snapshots.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSnapshotsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.snapshots.get({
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

export function usePostV3Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.templates.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.templates.post>[0]
            options?: Parameters<typeof client.v3.templates.post>[1]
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
  const mutationDefaults = getPostV3TemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TemplatesQueryKey(options?: Parameters<typeof client.v2.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/templates', keyArgs] as const
}

export function getV2TemplatesQueryOptions(
  options?: Parameters<typeof client.v2.templates.get>[0],
) {
  return {
    queryKey: getV2TemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Templates<
  TData = Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.templates.get({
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

export function getTemplatesTemplateIDFilesHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['files']>[0]>,
) {
  return [
    'templates',
    '/templates/{templateID}/files/{hash}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getTemplatesTemplateIDFilesHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDFilesHashQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDFilesHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.templates>['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDFilesHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.templates>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDFilesHashQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions(options?: Parameters<typeof client.templates.get>[0]) {
  return {
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.get({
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

export function getDefaultTemplatesQueryKey() {
  return ['default-templates', '/default-templates'] as const
}

export function getDefaultTemplatesQueryOptions(
  options?: Parameters<(typeof client)['default-templates']['get']>[0],
) {
  return {
    queryKey: getDefaultTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['default-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDefaultTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['default-templates']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['default-templates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDefaultTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['default-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDefaultTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['default-templates'].get({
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

export function getUnstableTemplatesSearchQueryKey(
  options?: Parameters<typeof client.unstable.templates.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/templates/search', keyArgs] as const
}

export function getUnstableTemplatesSearchQueryOptions(
  options?: Parameters<typeof client.unstable.templates.search.get>[0],
) {
  return {
    queryKey: getUnstableTemplatesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.templates.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableTemplatesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.templates.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.unstable.templates.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableTemplatesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.unstable.templates.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableTemplatesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.templates.search.get({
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

export function getUnstableBuildsQueryKey(
  options?: Parameters<typeof client.unstable.builds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/builds', keyArgs] as const
}

export function getUnstableBuildsQueryOptions(
  options?: Parameters<typeof client.unstable.builds.get>[0],
) {
  return {
    queryKey: getUnstableBuildsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableBuilds<
  TData = Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.builds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.unstable.builds.get>>, { error: null }>['data'],
          ReturnType<typeof getUnstableBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.unstable.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableBuildsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.builds.get({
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

export function getUnstableBuildsStatusesQueryKey(
  options: Parameters<typeof client.unstable.builds.statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/builds/statuses', keyArgs] as const
}

export function getUnstableBuildsStatusesQueryOptions(
  options: Parameters<typeof client.unstable.builds.statuses.get>[0],
) {
  return {
    queryKey: getUnstableBuildsStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.builds.statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableBuildsStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.unstable.builds.statuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableBuildsStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.unstable.builds.statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableBuildsStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.builds.statuses.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableBuildsBuildIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.builds>[0]>,
) {
  return ['unstable', '/unstable/builds/{buildID}', toValue(params)] as const
}

export function getUnstableBuildsBuildIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.builds>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.builds>['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableBuildsBuildIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable
        .builds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableBuildsBuildID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.builds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.builds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableBuildsBuildIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableBuildsBuildIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable
          .builds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}', toValue(params), keyArgs] as const
}

export function getTemplatesTemplateIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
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
      const { data, error } = await client.templates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTemplatesTemplateID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTemplatesTemplateIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchTemplatesTemplateIDMutationKey() {
  return ['templates', '/templates/{templateID}', 'PATCH'] as const
}

export function getPatchTemplatesTemplateIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>) {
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
      const { data, error } = await client.templates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTemplatesTemplateID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTemplatesTemplateIDMutationOptions<TError, TOnMutateResult>(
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

export function getTemplatesTemplateIDBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}/builds', toValue(params), keyArgs] as const
}

export function getTemplatesTemplateIDBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.templates>['builds']>[0]>,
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
      const { data, error } = await client.v2
        .templates(toValue(params))
        .builds(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TemplatesTemplateIDBuildsBuildID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.templates>['builds']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.templates>['builds']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TemplatesTemplateIDBuildsBuildIDMutationOptions<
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

export function getV2TemplatesTemplateIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
) {
  return ['v2', '/v2/templates/{templateID}', toValue(params)] as const
}

export function getV2TemplatesTemplateIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TemplatesTemplateIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TemplatesTemplateID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TemplatesTemplateIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TemplatesTemplateIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>) {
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
      const { data, error } = await client.v2.templates(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2TemplatesTemplateID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.templates>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2TemplatesTemplateIDMutationOptions<TError, TOnMutateResult>(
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

export function getTemplatesTemplateIDBuildsBuildIDStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['builds']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'templates',
    '/templates/{templateID}/builds/{buildID}/status',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTemplatesTemplateIDBuildsBuildIDStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['builds']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTemplatesTemplateIDBuildsBuildIDStatusQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .builds(toValue(params2))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDBuildsBuildIDStatus<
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
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['builds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDBuildsBuildIDStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.templates>['builds']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTemplatesTemplateIDBuildsBuildIDStatusQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .builds(toValue(params2))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDBuildsBuildIDLogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['builds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'templates',
    '/templates/{templateID}/builds/{buildID}/logs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTemplatesTemplateIDBuildsBuildIDLogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['builds']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getTemplatesTemplateIDBuildsBuildIDLogsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .builds(toValue(params2))
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDBuildsBuildIDLogs<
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
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['builds']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDBuildsBuildIDLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.templates>['builds']>['logs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTemplatesTemplateIDBuildsBuildIDLogsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .builds(toValue(params2))
          .logs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostTemplatesTags<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.tags.post>[0]
            options?: Parameters<typeof client.templates.tags.post>[1]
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
  const mutationDefaults = getPostTemplatesTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteTemplatesTags<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.tags.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTemplatesTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDTagsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
) {
  return ['templates', '/templates/{templateID}/tags', toValue(params)] as const
}

export function getTemplatesTemplateIDTagsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['tags']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDTagsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDTagsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .tags.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDTagsGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['tags']['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}/tags/groups', toValue(params), keyArgs] as const
}

export function getTemplatesTemplateIDTagsGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['tags']['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDTagsGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .tags.groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDTagsGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDTagsGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['tags']['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDTagsGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .tags.groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDTagsCountQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
) {
  return ['templates', '/templates/{templateID}/tags/count', toValue(params)] as const
}

export function getTemplatesTemplateIDTagsCountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['tags']['count']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDTagsCountQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .tags.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDTagsCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['count']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDTagsCountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['tags']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDTagsCountQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .tags.count.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDTagsExistsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options: Parameters<ReturnType<typeof client.templates>['tags']['exists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates/{templateID}/tags/exists', toValue(params), keyArgs] as const
}

export function getTemplatesTemplateIDTagsExistsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options: Parameters<ReturnType<typeof client.templates>['tags']['exists']['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIDTagsExistsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .tags.exists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDTagsExists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['tags']['exists']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDTagsExistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.templates>['tags']['exists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIDTagsExistsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .tags.exists.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIDTagsTagAssignmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['tags']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'templates',
    '/templates/{templateID}/tags/{tag}/assignments',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getTemplatesTemplateIDTagsTagAssignmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['tags']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getTemplatesTemplateIDTagsTagAssignmentsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .tags(toValue(params2))
        .assignments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateIDTagsTagAssignments<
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
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.templates>['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIDTagsTagAssignmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.templates>['tags']>['assignments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getTemplatesTemplateIDTagsTagAssignmentsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .tags(toValue(params2))
          .assignments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesAliasesAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates.aliases>[0]>,
) {
  return ['templates', '/templates/aliases/{alias}', toValue(params)] as const
}

export function getTemplatesAliasesAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates.aliases>[0]>,
  options?: Parameters<ReturnType<typeof client.templates.aliases>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesAliasesAliasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates
        .aliases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesAliasesAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates.aliases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates.aliases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesAliasesAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesAliasesAliasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates
          .aliases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getNodesQueryKey(options?: Parameters<typeof client.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes', keyArgs] as const
}

export function getNodesQueryOptions(options?: Parameters<typeof client.nodes.get>[0]) {
  return {
    queryKey: getNodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
          ReturnType<typeof getNodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nodes.get({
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

export function getNodesNodeIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/{nodeID}', toValue(params), keyArgs] as const
}

export function getNodesNodeIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostNodesNodeIDMutationKey() {
  return ['nodes', '/nodes/{nodeID}', 'POST'] as const
}

export function getPostNodesNodeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>) {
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
      const { data, error } = await client.nodes(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesNodeIDSandboxesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['sandboxes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/{nodeID}/sandboxes', toValue(params), keyArgs] as const
}

export function getNodesNodeIDSandboxesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: Parameters<ReturnType<typeof client.nodes>['sandboxes']['get']>[0],
) {
  return {
    queryKey: computed(() => getNodesNodeIDSandboxesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .nodes(toValue(params))
        .sandboxes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useNodesNodeIDSandboxes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.nodes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.nodes>['sandboxes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getNodesNodeIDSandboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['sandboxes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getNodesNodeIDSandboxesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .nodes(toValue(params))
          .sandboxes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>) {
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
      const { data, error } = await client.admin
        .teams(toValue(params))
        .sandboxes.kill.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsTeamIDSandboxesKill<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.admin.teams>['sandboxes']['kill']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsTeamIDSandboxesKillMutationOptions<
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

export function getAdminSandboxesRunningCountsQueryKey() {
  return ['admin', '/admin/sandboxes/running-counts'] as const
}

export function getAdminSandboxesRunningCountsQueryOptions(
  options?: Parameters<(typeof client.admin.sandboxes)['running-counts']['get']>[0],
) {
  return {
    queryKey: getAdminSandboxesRunningCountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin.sandboxes['running-counts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAdminSandboxesRunningCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.admin.sandboxes)['running-counts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminSandboxesRunningCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin.sandboxes)['running-counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAdminSandboxesRunningCountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin.sandboxes['running-counts'].get({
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

export function getAdminSandboxesSandboxIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sandboxes>[0]>,
) {
  return ['admin', '/admin/sandboxes/{sandboxID}', toValue(params)] as const
}

export function getAdminSandboxesSandboxIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.sandboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminSandboxesSandboxIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .sandboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminSandboxesSandboxID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.sandboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminSandboxesSandboxIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.sandboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminSandboxesSandboxIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .sandboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableAdminSandboxesSandboxIDOverviewQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
) {
  return ['unstable', '/unstable/admin/sandboxes/{sandboxID}/overview', toValue(params)] as const
}

export function getUnstableAdminSandboxesSandboxIDOverviewQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableAdminSandboxesSandboxIDOverviewQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin
        .sandboxes(toValue(params))
        .overview.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminSandboxesSandboxIDOverview<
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
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminSandboxesSandboxIDOverviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['overview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableAdminSandboxesSandboxIDOverviewQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin
          .sandboxes(toValue(params))
          .overview.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableAdminSandboxesSandboxIDBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'unstable',
    '/unstable/admin/sandboxes/{sandboxID}/builds',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUnstableAdminSandboxesSandboxIDBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableAdminSandboxesSandboxIDBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin
        .sandboxes(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminSandboxesSandboxIDBuilds<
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
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminSandboxesSandboxIDBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUnstableAdminSandboxesSandboxIDBuildsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin
          .sandboxes(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>) {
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
        .sandboxes(toValue(params))
        .builds.restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnstableAdminSandboxesSandboxIDBuildsRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.sandboxes>['builds']['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.sandboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnstableAdminSandboxesSandboxIDBuildsRestoreMutationOptions<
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

export function getPostAdminTeamsTeamIDBuildsCancelMutationKey() {
  return ['admin', '/admin/teams/{teamID}/builds/cancel', 'POST'] as const
}

export function getPostAdminTeamsTeamIDBuildsCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>) {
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
      const { data, error } = await client.admin
        .teams(toValue(params))
        .builds.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsTeamIDBuildsCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['builds']['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsTeamIDBuildsCancelMutationOptions<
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

export function getAdminTeamsTeamIDApiKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
) {
  return ['admin', '/admin/teams/{teamID}/api-keys', toValue(params)] as const
}

export function getAdminTeamsTeamIDApiKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getAdminTeamsTeamIDApiKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.admin
        .teams(toValue(params))
        ['api-keys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAdminTeamsTeamIDApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAdminTeamsTeamIDApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.admin.teams>['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAdminTeamsTeamIDApiKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.admin
          .teams(toValue(params))
          ['api-keys'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>) {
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
      const { data, error } = await client.admin
        .teams(toValue(params))
        ['api-keys'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminTeamsTeamIDApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTeamsTeamIDApiKeysMutationOptions<TError, TOnMutateResult>(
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
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.teams>['api-keys']>[0]>,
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
        .teams(toValue(params))
        ['api-keys'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAdminTeamsTeamIDApiKeysApiKeyID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.admin.teams>['api-keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.admin.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.admin.teams>['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAdminTeamsTeamIDApiKeysApiKeyIDMutationOptions<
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

export function getUnstableManagementTelemetryNamesQueryKey() {
  return ['unstable', '/unstable/management/telemetry/names'] as const
}

export function getUnstableManagementTelemetryNamesQueryOptions(
  options?: Parameters<typeof client.unstable.management.telemetry.names.get>[0],
) {
  return {
    queryKey: getUnstableManagementTelemetryNamesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.management.telemetry.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableManagementTelemetryNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.unstable.management.telemetry.names.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableManagementTelemetryNamesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.unstable.management.telemetry.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableManagementTelemetryNamesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.management.telemetry.names.get({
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

export function getDeleteUnstableManagementClustersClusterIDMutationKey() {
  return ['unstable', '/unstable/management/clusters/{clusterID}', 'DELETE'] as const
}

export function getDeleteUnstableManagementClustersClusterIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>) {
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
        .clusters(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUnstableManagementClustersClusterID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.clusters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUnstableManagementClustersClusterIDMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>) {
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
        .clusters(toValue(params))
        .registration.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUnstableManagementClustersClusterIDRegistration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['registration']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUnstableManagementClustersClusterIDRegistrationMutationOptions<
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

export function getUnstableManagementClustersClusterIDProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
) {
  return [
    'unstable',
    '/unstable/management/clusters/{clusterID}/projects',
    toValue(params),
  ] as const
}

export function getUnstableManagementClustersClusterIDProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.unstable.management.clusters>['projects']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getUnstableManagementClustersClusterIDProjectsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.management
        .clusters(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableManagementClustersClusterIDProjects<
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
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.unstable.management.clusters>['projects']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableManagementClustersClusterIDProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.unstable.management.clusters>['projects']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableManagementClustersClusterIDProjectsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.management
          .clusters(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>) {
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
        .clusters(toValue(params))
        .deletion.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementClustersClusterIDDeletion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.clusters>['deletion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementClustersClusterIDDeletionMutationOptions<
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

export function getUnstableManagementClustersClusterIDDestroyReadinessQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
) {
  return [
    'unstable',
    '/unstable/management/clusters/{clusterID}/destroy-readiness',
    toValue(params),
  ] as const
}

export function getUnstableManagementClustersClusterIDDestroyReadinessQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: Parameters<
    ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getUnstableManagementClustersClusterIDDestroyReadinessQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.management
        .clusters(toValue(params))
        ['destroy-readiness'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableManagementClustersClusterIDDestroyReadiness<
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
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableManagementClustersClusterIDDestroyReadinessQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.unstable.management.clusters>['destroy-readiness']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUnstableManagementClustersClusterIDDestroyReadinessQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.management
          .clusters(toValue(params))
          ['destroy-readiness'].get({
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

export function getPutUnstableManagementProjectsProjectIDMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}', 'PUT'] as const
}

export function getPutUnstableManagementProjectsProjectIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>) {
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
      const { data, error } = await client.unstable.management
        .projects(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementProjectsProjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementProjectsProjectIDMutationOptions<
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

export function getDeleteUnstableManagementProjectsProjectIDMutationKey() {
  return ['unstable', '/unstable/management/projects/{projectID}', 'DELETE'] as const
}

export function getDeleteUnstableManagementProjectsProjectIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>) {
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
        .projects(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUnstableManagementProjectsProjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.management.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUnstableManagementProjectsProjectIDMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.unstable.management.projects>['members']>[0]
  >,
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
        .projects(toValue(params))
        .members(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementProjectsProjectIDMembersUserID<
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
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.unstable.management.projects>['members']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementProjectsProjectIDMembersUserIDMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>) {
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
        .projects(toValue(params))
        .limits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementProjectsProjectIDLimits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['limits']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementProjectsProjectIDLimitsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>) {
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
        .projects(toValue(params))
        .settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementProjectsProjectIDSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementProjectsProjectIDSettingsMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>) {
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
        .projects(toValue(params))
        .block.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementProjectsProjectIDBlock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['block']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementProjectsProjectIDBlockMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>) {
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
        .projects(toValue(params))
        .ban.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableManagementProjectsProjectIDBan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.management.projects>['ban']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.management.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableManagementProjectsProjectIDBanMutationOptions<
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

export function usePostUnstableAdminTeamsQuery<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.teams.query.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnstableAdminTeamsQueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUnstableAdminTeamsBans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.teams.bans.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnstableAdminTeamsBansMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUnstableAdminTeamsTeamIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>,
) {
  return ['unstable', '/unstable/admin/teams/{teamID}', toValue(params)] as const
}

export function getUnstableAdminTeamsTeamIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableAdminTeamsTeamIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminTeamsTeamID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminTeamsTeamIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUnstableAdminTeamsTeamIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>) {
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
        .teams(toValue(params))
        ['scheduling-labels'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableAdminTeamsTeamIDSchedulingLabels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.teams>['scheduling-labels']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableAdminTeamsTeamIDSchedulingLabelsMutationOptions<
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

export function getPutUnstableAdminTeamsTeamIDBanMutationKey() {
  return ['unstable', '/unstable/admin/teams/{teamID}/ban', 'PUT'] as const
}

export function getPutUnstableAdminTeamsTeamIDBanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>) {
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
      const { data, error } = await client.unstable.admin
        .teams(toValue(params))
        .ban.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUnstableAdminTeamsTeamIDBan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUnstableAdminTeamsTeamIDBanMutationOptions<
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

export function getDeleteUnstableAdminTeamsTeamIDBanMutationKey() {
  return ['unstable', '/unstable/admin/teams/{teamID}/ban', 'DELETE'] as const
}

export function getDeleteUnstableAdminTeamsTeamIDBanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>) {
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
      const { data, error } = await client.unstable.admin
        .teams(toValue(params))
        .ban.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUnstableAdminTeamsTeamIDBan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.teams>['ban']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUnstableAdminTeamsTeamIDBanMutationOptions<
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

export function getUnstableAdminClustersTeamCountsQueryKey() {
  return ['unstable', '/unstable/admin/clusters/team-counts'] as const
}

export function getUnstableAdminClustersTeamCountsQueryOptions(
  options?: Parameters<(typeof client.unstable.admin.clusters)['team-counts']['get']>[0],
) {
  return {
    queryKey: getUnstableAdminClustersTeamCountsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin.clusters['team-counts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminClustersTeamCounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.unstable.admin.clusters)['team-counts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminClustersTeamCountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.unstable.admin.clusters)['team-counts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableAdminClustersTeamCountsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin.clusters['team-counts'].get({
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

export function getUnstableAdminClustersClusterIDTeamsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'unstable',
    '/unstable/admin/clusters/{clusterID}/teams',
    toValue(params),
    keyArgs,
  ] as const
}

export function getUnstableAdminClustersClusterIDTeamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>[0],
) {
  return {
    queryKey: computed(() => getUnstableAdminClustersClusterIDTeamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin
        .clusters(toValue(params))
        .teams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminClustersClusterIDTeams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminClustersClusterIDTeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.unstable.admin.clusters>['teams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getUnstableAdminClustersClusterIDTeamsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin
          .clusters(toValue(params))
          .teams.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUnstableAdminTemplatesAliasesQueryKey(
  options: Parameters<typeof client.unstable.admin.templates.aliases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/admin/templates/aliases', keyArgs] as const
}

export function getUnstableAdminTemplatesAliasesQueryOptions(
  options: Parameters<typeof client.unstable.admin.templates.aliases.get>[0],
) {
  return {
    queryKey: getUnstableAdminTemplatesAliasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin.templates.aliases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminTemplatesAliases<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminTemplatesAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.unstable.admin.templates.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableAdminTemplatesAliasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin.templates.aliases.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostUnstableAdminTemplatesAliases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnstableAdminTemplatesAliasesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostUnstableAdminTemplatesAliasesResolve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.aliases.resolve.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnstableAdminTemplatesAliasesResolveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.templates.aliases>[0]>) {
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
        .aliases(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUnstableAdminTemplatesAliasesAliasID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.aliases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.templates.aliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUnstableAdminTemplatesAliasesAliasIDMutationOptions<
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

export function usePostUnstableAdminTemplatesDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.defaults.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnstableAdminTemplatesDefaultsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.templates.defaults>[0]>) {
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
        .defaults(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUnstableAdminTemplatesDefaultsTemplateID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.templates.defaults>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUnstableAdminTemplatesDefaultsTemplateIDMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.templates.defaults>[0]>) {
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
        .defaults(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUnstableAdminTemplatesDefaultsTemplateID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.unstable.admin.templates.defaults>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.unstable.admin.templates.defaults>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUnstableAdminTemplatesDefaultsTemplateIDMutationOptions<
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

export function getUnstableAdminTemplatesLookupQueryKey(
  options: Parameters<typeof client.unstable.admin.templates.lookup.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['unstable', '/unstable/admin/templates/lookup', keyArgs] as const
}

export function getUnstableAdminTemplatesLookupQueryOptions(
  options: Parameters<typeof client.unstable.admin.templates.lookup.get>[0],
) {
  return {
    queryKey: getUnstableAdminTemplatesLookupQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.unstable.admin.templates.lookup.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUnstableAdminTemplatesLookup<
  TData = Extract<
    Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.unstable.admin.templates.lookup.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUnstableAdminTemplatesLookupQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.unstable.admin.templates.lookup.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUnstableAdminTemplatesLookupQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.unstable.admin.templates.lookup.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiKeysQueryKey() {
  return ['api-keys', '/api-keys'] as const
}

export function getApiKeysQueryOptions(
  options?: Parameters<(typeof client)['api-keys']['get']>[0],
) {
  return {
    queryKey: getApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['api-keys'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiKeys<
  TData = Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['api-keys']['get']>>, { error: null }>['data'],
          ReturnType<typeof getApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['api-keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['api-keys'].get({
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

export function usePostApiKeys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['api-keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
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
      const { data, error } = await client['api-keys'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiKeysApiKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiKeysApiKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>) {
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
      const { data, error } = await client['api-keys'](toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiKeysApiKeyID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['api-keys']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['api-keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiKeysApiKeyIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVolumesQueryKey() {
  return ['volumes', '/volumes'] as const
}

export function getVolumesQueryOptions(options?: Parameters<typeof client.volumes.get>[0]) {
  return {
    queryKey: getVolumesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.volumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
          ReturnType<typeof getVolumesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVolumesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.volumes.get({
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

export function usePostVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.volumes.post>[0]
            options?: Parameters<typeof client.volumes.post>[1]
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
  const mutationDefaults = getPostVolumesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVolumesVolumeIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
) {
  return ['volumes', '/volumes/{volumeID}', toValue(params)] as const
}

export function getVolumesVolumeIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
  options?: Parameters<ReturnType<typeof client.volumes>['get']>[0],
) {
  return {
    queryKey: computed(() => getVolumesVolumeIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .volumes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useVolumesVolumeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.volumes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getVolumesVolumeIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volumes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getVolumesVolumeIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .volumes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteVolumesVolumeIDMutationKey() {
  return ['volumes', '/volumes/{volumeID}', 'DELETE'] as const
}

export function getDeleteVolumesVolumeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>) {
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
      const { data, error } = await client.volumes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVolumesVolumeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volumes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.volumes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVolumesVolumeIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsQueryKey(options?: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function getSecretsQueryOptions(options?: Parameters<typeof client.secrets.get>[0]) {
  return {
    queryKey: getSecretsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSecrets<
  TData = Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
          ReturnType<typeof getSecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSecretsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.secrets.get({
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

export function usePostSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.secrets.post>[0]
            options?: Parameters<typeof client.secrets.post>[1]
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
  const mutationDefaults = getPostSecretsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretsSecretIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>,
) {
  return ['secrets', '/secrets/{secretID}', toValue(params)] as const
}

export function getSecretsSecretIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>,
  options?: Parameters<ReturnType<typeof client.secrets>['get']>[0],
) {
  return {
    queryKey: computed(() => getSecretsSecretIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .secrets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSecretsSecretID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.secrets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecretsSecretIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secrets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSecretsSecretIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .secrets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSecretsSecretIDMutationKey() {
  return ['secrets', '/secrets/{secretID}', 'POST'] as const
}

export function getPostSecretsSecretIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>) {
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
      const { data, error } = await client.secrets(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretsSecretID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretsSecretIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSecretsSecretIDMutationKey() {
  return ['secrets', '/secrets/{secretID}', 'DELETE'] as const
}

export function getDeleteSecretsSecretIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>) {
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
      const { data, error } = await client.secrets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecretsSecretID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecretsSecretIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getClustersClusterIDRigsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
) {
  return ['clusters', '/clusters/{clusterID}/rigs', toValue(params)] as const
}

export function getClustersClusterIDRigsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: Parameters<ReturnType<typeof client.clusters>['rigs']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIDRigsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .rigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersClusterIDRigs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.clusters>['rigs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIDRigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.clusters>['rigs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIDRigsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .rigs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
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
        .clusters(toValue(params))
        .rigs(toValue(params2))
        .capacity.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutClustersClusterIDRigsRigIDCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['capacity']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutClustersClusterIDRigsRigIDCapacityMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']['instances']>[0]>,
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
        .clusters(toValue(params))
        .rigs.instances(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteClustersClusterIDRigsInstancesInstanceID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteClustersClusterIDRigsInstancesInstanceIDMutationOptions<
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

export function getClustersClusterIDRigsRigIDInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
) {
  return [
    'clusters',
    '/clusters/{clusterID}/rigs/{rigID}/instances',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getClustersClusterIDRigsRigIDInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIDRigsRigIDInstancesQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .rigs(toValue(params2))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersClusterIDRigsRigIDInstances<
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIDRigsRigIDInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clusters>['rigs']>['instances']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getClustersClusterIDRigsRigIDInstancesQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .rigs(toValue(params2))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getClustersClusterIDRigsRigIDErrorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'clusters',
    '/clusters/{clusterID}/rigs/{rigID}/errors',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getClustersClusterIDRigsRigIDErrorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>[0],
) {
  return {
    queryKey: computed(() => getClustersClusterIDRigsRigIDErrorsQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .clusters(toValue(params))
        .rigs(toValue(params2))
        .errors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useClustersClusterIDRigsRigIDErrors<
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
  params: MaybeRefOrGetter<Parameters<typeof client.clusters>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.clusters>['rigs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getClustersClusterIDRigsRigIDErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.clusters>['rigs']>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getClustersClusterIDRigsRigIDErrorsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .clusters(toValue(params))
          .rigs(toValue(params2))
          .errors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsSandboxesSandboxIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.events.sandboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/sandboxes/{sandboxID}', toValue(params), keyArgs] as const
}

export function getEventsSandboxesSandboxIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events.sandboxes>[0]>,
  options?: Parameters<ReturnType<typeof client.events.sandboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsSandboxesSandboxIDQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events
        .sandboxes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsSandboxesSandboxID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.sandboxes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.sandboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsSandboxesSandboxIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.sandboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsSandboxesSandboxIDQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events
          .sandboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsSandboxesQueryKey(
  options?: Parameters<typeof client.events.sandboxes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/sandboxes', keyArgs] as const
}

export function getEventsSandboxesQueryOptions(
  options?: Parameters<typeof client.events.sandboxes.get>[0],
) {
  return {
    queryKey: getEventsSandboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.sandboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsSandboxes<
  TData = Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.sandboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.sandboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsSandboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.sandboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsSandboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.sandboxes.get({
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

export function getEventsWebhooksQueryKey() {
  return ['events', '/events/webhooks'] as const
}

export function getEventsWebhooksQueryOptions(
  options?: Parameters<typeof client.events.webhooks.get>[0],
) {
  return {
    queryKey: getEventsWebhooksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEventsWebhooks<
  TData = Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.events.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.events.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getEventsWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.events.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEventsWebhooksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events.webhooks.get({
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

export function usePostEventsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.events.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.events.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.events.webhooks.post>[0]
            options?: Parameters<typeof client.events.webhooks.post>[1]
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
  const mutationDefaults = getPostEventsWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEventsWebhooksWebhookIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
) {
  return ['events', '/events/webhooks/{webhookID}', toValue(params)] as const
}

export function getEventsWebhooksWebhookIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.events.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsWebhooksWebhookIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsWebhooksWebhookID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsWebhooksWebhookIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsWebhooksWebhookIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>) {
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
      const { data, error } = await client.events.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEventsWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEventsWebhooksWebhookIDMutationOptions<TError, TOnMutateResult>(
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

export function getPatchEventsWebhooksWebhookIDMutationKey() {
  return ['events', '/events/webhooks/{webhookID}', 'PATCH'] as const
}

export function getPatchEventsWebhooksWebhookIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>) {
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
      const { data, error } = await client.events.webhooks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEventsWebhooksWebhookID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEventsWebhooksWebhookIDMutationOptions<TError, TOnMutateResult>(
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

export function getEventsWebhooksWebhookIDDeliveriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.events.webhooks>['deliveries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/webhooks/{webhookID}/deliveries', toValue(params), keyArgs] as const
}

export function getEventsWebhooksWebhookIDDeliveriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.events.webhooks>['deliveries']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsWebhooksWebhookIDDeliveriesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events
        .webhooks(toValue(params))
        .deliveries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsWebhooksWebhookIDDeliveries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['deliveries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsWebhooksWebhookIDDeliveriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.webhooks>['deliveries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsWebhooksWebhookIDDeliveriesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events
          .webhooks(toValue(params))
          .deliveries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEventsWebhooksWebhookIDStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.events.webhooks>['stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/webhooks/{webhookID}/stats', toValue(params), keyArgs] as const
}

export function getEventsWebhooksWebhookIDStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.events.webhooks>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getEventsWebhooksWebhookIDStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.events
        .webhooks(toValue(params))
        .stats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEventsWebhooksWebhookIDStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.events.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.events.webhooks>['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEventsWebhooksWebhookIDStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.events.webhooks>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEventsWebhooksWebhookIDStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.events
          .webhooks(toValue(params))
          .stats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
