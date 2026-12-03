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

export function getV3beta1Key() {
  return ['v3beta1'] as const
}

export function getV3beta1AgentTestCasesCalculateCoverageQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{agent}/testCases:calculateCoverage', params, keyArgs] as const
}

export function getV3beta1AgentTestCasesCalculateCoverageQueryOptions<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1AgentTestCasesCalculateCoverageQueryKey>
  >({
    queryKey: getV3beta1AgentTestCasesCalculateCoverageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        ['testCases:calculateCoverage'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1AgentTestCasesCalculateCoverageQueryKey>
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
      ...getV3beta1AgentTestCasesCalculateCoverageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1AgentTestCasesCalculateCoverage<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1AgentTestCasesCalculateCoverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1AgentTestCasesCalculateCoverageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1NameQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}', params, keyArgs] as const
}

export function getV3beta1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1NameQueryKey>
  >({
    queryKey: getV3beta1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3beta1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3beta1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV3beta1NameMutationKey() {
  return ['v3beta1', '/v3beta1/{name}', 'DELETE'] as const
}

export function getDeleteV3beta1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/locations', params, keyArgs] as const
}

export function getV3beta1NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1NameLocationsQueryKey>
  >({
    queryKey: getV3beta1NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameLocationsQueryKey>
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
      ...getV3beta1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1NameLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1NameOperationsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/operations', params, keyArgs] as const
}

export function getV3beta1NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1NameOperationsQueryKey>
  >({
    queryKey: getV3beta1NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameOperationsQueryKey>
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
      ...getV3beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1NameOperationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1ParentAgentsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/agents', params, keyArgs] as const
}

export function getV3beta1ParentAgentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentAgentsQueryKey>
  >({
    queryKey: getV3beta1ParentAgentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .agents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentAgentsQueryKey>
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
      ...getV3beta1ParentAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentAgents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentAgentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentAgentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).agents.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/changelogs', params, keyArgs] as const
}

export function getV3beta1ParentChangelogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentChangelogsQueryKey>
  >({
    queryKey: getV3beta1ParentChangelogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .changelogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentChangelogsQueryKey>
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
      ...getV3beta1ParentChangelogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentChangelogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentChangelogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentChangelogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1ParentContinuousTestResultsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/continuousTestResults', params, keyArgs] as const
}

export function getV3beta1ParentContinuousTestResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentContinuousTestResultsQueryKey>
  >({
    queryKey: getV3beta1ParentContinuousTestResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .continuousTestResults.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentContinuousTestResultsQueryKey>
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
      ...getV3beta1ParentContinuousTestResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentContinuousTestResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentContinuousTestResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentContinuousTestResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1ParentDeploymentsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/deployments', params, keyArgs] as const
}

export function getV3beta1ParentDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentDeploymentsQueryKey>
  >({
    queryKey: getV3beta1ParentDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentDeploymentsQueryKey>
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
      ...getV3beta1ParentDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1ParentEntityTypesQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/entityTypes', params, keyArgs] as const
}

export function getV3beta1ParentEntityTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentEntityTypesQueryKey>
  >({
    queryKey: getV3beta1ParentEntityTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .entityTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentEntityTypesQueryKey>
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
      ...getV3beta1ParentEntityTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentEntityTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentEntityTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentEntityTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).entityTypes.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/environments', params, keyArgs] as const
}

export function getV3beta1ParentEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentEnvironmentsQueryKey>
  >({
    queryKey: getV3beta1ParentEnvironmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentEnvironmentsQueryKey>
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
      ...getV3beta1ParentEnvironmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentEnvironments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentEnvironmentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).environments.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/experiments', params, keyArgs] as const
}

export function getV3beta1ParentExperimentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentExperimentsQueryKey>
  >({
    queryKey: getV3beta1ParentExperimentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .experiments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentExperimentsQueryKey>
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
      ...getV3beta1ParentExperimentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentExperiments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentExperimentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentExperimentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).experiments.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/flows', params, keyArgs] as const
}

export function getV3beta1ParentFlowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentFlowsQueryKey>
  >({
    queryKey: getV3beta1ParentFlowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .flows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3beta1ParentFlowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentFlows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentFlowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3beta1ParentFlowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).flows.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params)['flows:import'].post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/intents', params, keyArgs] as const
}

export function getV3beta1ParentIntentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentIntentsQueryKey>
  >({
    queryKey: getV3beta1ParentIntentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .intents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentIntentsQueryKey>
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
      ...getV3beta1ParentIntentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentIntents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentIntentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentIntentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).intents.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/pages', params, keyArgs] as const
}

export function getV3beta1ParentPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentPagesQueryKey>
  >({
    queryKey: getV3beta1ParentPagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3beta1ParentPagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3beta1ParentPagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).pages.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/results', params, keyArgs] as const
}

export function getV3beta1ParentResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentResultsQueryKey>
  >({
    queryKey: getV3beta1ParentResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .results.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentResultsQueryKey>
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
      ...getV3beta1ParentResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV3beta1ParentSecuritySettingsQueryKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/securitySettings', params, keyArgs] as const
}

export function getV3beta1ParentSecuritySettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentSecuritySettingsQueryKey>
  >({
    queryKey: getV3beta1ParentSecuritySettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .securitySettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentSecuritySettingsQueryKey>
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
      ...getV3beta1ParentSecuritySettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentSecuritySettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentSecuritySettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentSecuritySettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).securitySettings.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/testCases', params, keyArgs] as const
}

export function getV3beta1ParentTestCasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentTestCasesQueryKey>
  >({
    queryKey: getV3beta1ParentTestCasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .testCases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentTestCasesQueryKey>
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
      ...getV3beta1ParentTestCasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentTestCases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentTestCasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentTestCasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).testCases.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
        .v3beta1(params)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params)['testCases:batchRun'].post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params)['testCases:export'].post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params)['testCases:import'].post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/transitionRouteGroups', params, keyArgs] as const
}

export function getV3beta1ParentTransitionRouteGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentTransitionRouteGroupsQueryKey>
  >({
    queryKey: getV3beta1ParentTransitionRouteGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .transitionRouteGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentTransitionRouteGroupsQueryKey>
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
      ...getV3beta1ParentTransitionRouteGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentTransitionRouteGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentTransitionRouteGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentTransitionRouteGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).transitionRouteGroups.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/versions', params, keyArgs] as const
}

export function getV3beta1ParentVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentVersionsQueryKey>
  >({
    queryKey: getV3beta1ParentVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentVersionsQueryKey>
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
      ...getV3beta1ParentVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).versions.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/webhooks', params, keyArgs] as const
}

export function getV3beta1ParentWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3beta1ParentWebhooksQueryKey>
  >({
    queryKey: getV3beta1ParentWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3beta1(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentWebhooksQueryKey>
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
      ...getV3beta1ParentWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV3beta1ParentWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3beta1ParentWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV3beta1ParentWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v3beta1>[0]) {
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
      const { data, error } = await client.v3beta1(params).webhooks.post(body, options)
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
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: Omit<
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
