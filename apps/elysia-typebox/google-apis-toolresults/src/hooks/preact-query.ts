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

export function getToolresultsKey() {
  return ['toolresults'] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories',
    params,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey>
  >({
    queryKey: getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesMutationKey() {
  return ['toolresults', '/toolresults/v1beta3/projects/{projectId}/histories', 'POST'] as const
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.toolresults.v1beta3.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostToolresultsV1beta3ProjectsProjectIdHistoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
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
  const mutationDefaults = getPostToolresultsV1beta3ProjectsProjectIdHistoriesMutationOptions<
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

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}',
    params,
    params2,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey>
  >({
    queryKey: getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
    >['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
    >['executions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey>
  >({
    queryKey: getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
      >['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
      >['executions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions',
    'POST',
  ] as const
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['post']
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
  const mutationDefaults =
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsMutationOptions<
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

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    params,
    params2,
    params3,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey
    >
  >({
    queryKey: getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    'PATCH',
  ] as const
}

export function getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['patch']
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
  const mutationDefaults =
    getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters',
    params,
    params2,
    params3,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['clusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['clusters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters/{clusterId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['clusters']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .clusters(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['clusters']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['clusters']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['environments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['environments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments/{environmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['environments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .environments(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['environments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['environments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps',
    'POST',
  ] as const
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['post']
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
  const mutationDefaults =
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
    'PATCH',
  ] as const
}

export function getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['patch']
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
  const mutationDefaults =
    getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfMetricsSummary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfMetricsSummary']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfMetricsSummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfMetricsSummary']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfMetricsSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfMetricsSummary']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfMetricsSummary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
    'POST',
  ] as const
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfMetricsSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfMetricsSummary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfMetricsSummary']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['post']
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
  const mutationDefaults =
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfSampleSeries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries',
    'POST',
  ] as const
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfSampleSeries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['post']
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
  const mutationDefaults =
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfSampleSeries(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >['samples']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}/samples',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >['samples']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['samples']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfSampleSeries(params5)
        .samples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamples<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['samples']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['samples']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamples<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['samples']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['samples']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateMutationKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}/samples:batchCreate',
    'POST',
  ] as const
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples:batchCreate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['samples:batchCreate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples:batchCreate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples:batchCreate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .perfSampleSeries(params5)
        ['samples:batchCreate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples:batchCreate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['samples:batchCreate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples:batchCreate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples:batchCreate']['post']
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
  const mutationDefaults =
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .testCases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['testCases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['testCases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases/{testCaseId}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['testCases']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .testCases(params5)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['testCases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['testCases']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, params5, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['thumbnails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/thumbnails',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['thumbnails']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['thumbnails']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey
    >
  >({
    queryKey:
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .histories(params2)
        .executions(params3)
        .steps(params4)
        .thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['thumbnails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['thumbnails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['thumbnails']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['thumbnails']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
) {
  return ['toolresults', '/toolresults/v1beta3/projects/{projectId}/settings', params] as const
}

export function getToolresultsV1beta3ProjectsProjectIdSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey>
  >({
    queryKey: getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolresultsV1beta3ProjectsProjectIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolresultsV1beta3ProjectsProjectIdSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolresultsV1beta3ProjectsProjectIdSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
