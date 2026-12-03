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

export function getToolresultsKey() {
  return ['toolresults'] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories',
    toValue(params),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>) {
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
        .projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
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
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
    >['executions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['clusters']['get']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['clusters']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .clusters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters/{clusterId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .clusters(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .clusters(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['environments']['get']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['environments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .environments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments/{environmentId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .environments(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .environments(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']['get']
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
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .perfMetricsSummary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .perfMetricsSummary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .perfSampleSeries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .perfSampleSeries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .perfSampleSeries(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .perfSampleSeries(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .perfSampleSeries(toValue(params5))
        .samples.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .perfSampleSeries(toValue(params5))
          .samples.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >[0]
  >,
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
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .perfSampleSeries(toValue(params5))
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .testCases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .testCases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']
    >[0]
  >,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases/{testCaseId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey(
        params,
        params2,
        params3,
        params4,
        params5,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .testCases(toValue(params5))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
  params5: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdQueryKey(
          params,
          params2,
          params3,
          params4,
          params5,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .testCases(toValue(params5))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >[0]
  >,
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
  return {
    queryKey: computed(() =>
      getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .histories(toValue(params2))
        .executions(toValue(params3))
        .steps(toValue(params4))
        .thumbnails.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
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
          ReturnType<
            typeof getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .histories(toValue(params2))
          .executions(toValue(params3))
          .steps(toValue(params4))
          .thumbnails.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/settings',
    toValue(params),
  ] as const
}

export function getToolresultsV1beta3ProjectsProjectIdSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.toolresults.v1beta3
        .projects(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.toolresults.v1beta3.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getToolresultsV1beta3ProjectsProjectIdSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
