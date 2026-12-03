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

export function getV3beta1Key() {
  return ['v3beta1'] as const
}

export function getV3beta1AgentTestCasesCalculateCoverageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3beta1',
    '/v3beta1/{agent}/testCases:calculateCoverage',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV3beta1AgentTestCasesCalculateCoverageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1AgentTestCasesCalculateCoverageQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        ['testCases:calculateCoverage'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1AgentTestCasesCalculateCoverage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1AgentTestCasesCalculateCoverageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV3beta1AgentTestCasesCalculateCoverageQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          ['testCases:calculateCoverage'].get({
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

export function getV3beta1NameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}', toValue(params), keyArgs] as const
}

export function getV3beta1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1NameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1NameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV3beta1NameMutationKey() {
  return ['v3beta1', '/v3beta1/{name}', 'DELETE'] as const
}

export function getDeleteV3beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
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
  const mutationDefaults = getDeleteV3beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3beta1NameMutationKey() {
  return ['v3beta1', '/v3beta1/{name}', 'PATCH'] as const
}

export function getPatchV3beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3beta1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['patch']>[1]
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
  const mutationDefaults = getPatchV3beta1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3beta1NameLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/locations', toValue(params), keyArgs] as const
}

export function getV3beta1NameLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1NameLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1NameLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1NameLocationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1NameOperationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/operations', toValue(params), keyArgs] as const
}

export function getV3beta1NameOperationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1NameOperationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1NameOperationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1NameOperationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .operations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1ParentAgentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/agents', toValue(params), keyArgs] as const
}

export function getV3beta1ParentAgentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentAgentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .agents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentAgentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentAgentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .agents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentAgentsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/agents', 'POST'] as const
}

export function getPostV3beta1ParentAgentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentAgentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).agents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentAgentsMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentChangelogsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/changelogs', toValue(params), keyArgs] as const
}

export function getV3beta1ParentChangelogsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentChangelogsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .changelogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentChangelogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentChangelogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentChangelogsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .changelogs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1ParentContinuousTestResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/continuousTestResults', toValue(params), keyArgs] as const
}

export function getV3beta1ParentContinuousTestResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentContinuousTestResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .continuousTestResults.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentContinuousTestResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentContinuousTestResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV3beta1ParentContinuousTestResultsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .continuousTestResults.get({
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

export function getV3beta1ParentDeploymentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/deployments', toValue(params), keyArgs] as const
}

export function getV3beta1ParentDeploymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentDeploymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentDeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentDeploymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .deployments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1ParentEntityTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/entityTypes', toValue(params), keyArgs] as const
}

export function getV3beta1ParentEntityTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentEntityTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .entityTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentEntityTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentEntityTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentEntityTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .entityTypes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentEntityTypesMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/entityTypes', 'POST'] as const
}

export function getPostV3beta1ParentEntityTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentEntityTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).entityTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentEntityTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentEntityTypesMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentEnvironmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/environments', toValue(params), keyArgs] as const
}

export function getV3beta1ParentEnvironmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentEnvironmentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentEnvironmentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .environments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentEnvironmentsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/environments', 'POST'] as const
}

export function getPostV3beta1ParentEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).environments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentEnvironmentsMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentExperimentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/experiments', toValue(params), keyArgs] as const
}

export function getV3beta1ParentExperimentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentExperimentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .experiments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentExperiments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentExperimentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentExperimentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .experiments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentExperimentsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/experiments', 'POST'] as const
}

export function getPostV3beta1ParentExperimentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentExperimentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).experiments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentExperimentsMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentFlowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/flows', toValue(params), keyArgs] as const
}

export function getV3beta1ParentFlowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentFlowsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .flows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentFlowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentFlowsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .flows.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentFlowsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/flows', 'POST'] as const
}

export function getPostV3beta1ParentFlowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentFlowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).flows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentFlowsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV3beta1ParentFlowsImportMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/flows:import', 'POST'] as const
}

export function getPostV3beta1ParentFlowsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentFlowsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        ['flows:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentFlowsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentFlowsImportMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentIntentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/intents', toValue(params), keyArgs] as const
}

export function getV3beta1ParentIntentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentIntentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .intents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentIntents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentIntentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentIntentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .intents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentIntentsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/intents', 'POST'] as const
}

export function getPostV3beta1ParentIntentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentIntentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).intents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentIntentsMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentPagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/pages', toValue(params), keyArgs] as const
}

export function getV3beta1ParentPagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentPagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentPagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentPagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .pages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentPagesMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/pages', 'POST'] as const
}

export function getPostV3beta1ParentPagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).pages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentPagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3beta1ParentResultsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/results', toValue(params), keyArgs] as const
}

export function getV3beta1ParentResultsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentResultsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentResultsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .results.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV3beta1ParentSecuritySettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/securitySettings', toValue(params), keyArgs] as const
}

export function getV3beta1ParentSecuritySettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentSecuritySettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .securitySettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentSecuritySettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentSecuritySettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentSecuritySettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .securitySettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentSecuritySettingsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/securitySettings', 'POST'] as const
}

export function getPostV3beta1ParentSecuritySettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentSecuritySettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .securitySettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentSecuritySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentSecuritySettingsMutationOptions<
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

export function getV3beta1ParentTestCasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/testCases', toValue(params), keyArgs] as const
}

export function getV3beta1ParentTestCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentTestCasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .testCases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentTestCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentTestCasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentTestCasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .testCases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentTestCasesMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases', 'POST'] as const
}

export function getPostV3beta1ParentTestCasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentTestCasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).testCases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentTestCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentTestCasesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV3beta1ParentTestCasesBatchDeleteMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:batchDelete', 'POST'] as const
}

export function getPostV3beta1ParentTestCasesBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentTestCasesBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        ['testCases:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentTestCasesBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']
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
  const mutationDefaults = getPostV3beta1ParentTestCasesBatchDeleteMutationOptions<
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

export function getPostV3beta1ParentTestCasesBatchRunMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:batchRun', 'POST'] as const
}

export function getPostV3beta1ParentTestCasesBatchRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentTestCasesBatchRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        ['testCases:batchRun'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentTestCasesBatchRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentTestCasesBatchRunMutationOptions<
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

export function getPostV3beta1ParentTestCasesExportMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:export', 'POST'] as const
}

export function getPostV3beta1ParentTestCasesExportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentTestCasesExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        ['testCases:export'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentTestCasesExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentTestCasesExportMutationOptions<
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

export function getPostV3beta1ParentTestCasesImportMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:import', 'POST'] as const
}

export function getPostV3beta1ParentTestCasesImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentTestCasesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        ['testCases:import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentTestCasesImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentTestCasesImportMutationOptions<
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

export function getV3beta1ParentTransitionRouteGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/transitionRouteGroups', toValue(params), keyArgs] as const
}

export function getV3beta1ParentTransitionRouteGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentTransitionRouteGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .transitionRouteGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentTransitionRouteGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentTransitionRouteGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV3beta1ParentTransitionRouteGroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .transitionRouteGroups.get({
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

export function getPostV3beta1ParentTransitionRouteGroupsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/transitionRouteGroups', 'POST'] as const
}

export function getPostV3beta1ParentTransitionRouteGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentTransitionRouteGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .transitionRouteGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentTransitionRouteGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']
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
  const mutationDefaults = getPostV3beta1ParentTransitionRouteGroupsMutationOptions<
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

export function getV3beta1ParentVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/versions', toValue(params), keyArgs] as const
}

export function getV3beta1ParentVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentVersionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentVersionsMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/versions', 'POST'] as const
}

export function getPostV3beta1ParentVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentVersionsMutationOptions<TError, TOnMutateResult>(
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

export function getV3beta1ParentWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/webhooks', toValue(params), keyArgs] as const
}

export function getV3beta1ParentWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV3beta1ParentWebhooksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v3beta1(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3beta1ParentWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3beta1ParentWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3beta1ParentWebhooksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v3beta1(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3beta1ParentWebhooksMutationKey() {
  return ['v3beta1', '/v3beta1/{parent}/webhooks', 'POST'] as const
}

export function getPostV3beta1ParentWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3beta1ParentWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3beta1(toValue(params)).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3beta1ParentWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[1]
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
  const mutationDefaults = getPostV3beta1ParentWebhooksMutationOptions<TError, TOnMutateResult>(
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
