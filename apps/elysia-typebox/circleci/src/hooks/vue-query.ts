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

export function getContextKey() {
  return ['context'] as const
}

export function getDeployKey() {
  return ['deploy'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getOrgKey() {
  return ['org'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getOtelKey() {
  return ['otel'] as const
}

export function getOwnerKey() {
  return ['owner'] as const
}

export function getPipelineKey() {
  return ['pipeline'] as const
}

export function getProjectKey() {
  return ['project'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getScheduleKey() {
  return ['schedule'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getWebhookKey() {
  return ['webhook'] as const
}

export function getWorkflowKey() {
  return ['workflow'] as const
}

export function getInsightsPagesProjectSlugSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.pages>[0]>,
  options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/pages/{project-slug}/summary', toValue(params), keyArgs] as const
}

export function getInsightsPagesProjectSlugSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.pages>[0]>,
  options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsightsPagesProjectSlugSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights
        .pages(toValue(params))
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsPagesProjectSlugSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.pages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsPagesProjectSlugSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsightsPagesProjectSlugSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights
          .pages(toValue(params))
          .summary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostInsightsPagesProjectSlugSummaryMutationKey() {
  return ['insights', '/insights/pages/{project-slug}/summary', 'POST'] as const
}

export function getPostInsightsPagesProjectSlugSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.insights.pages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[0]
      options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightsPagesProjectSlugSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights
        .pages(toValue(params))
        .summary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsightsPagesProjectSlugSummary<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights.pages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[0]
            options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['post']>[1]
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
  const mutationDefaults = getPostInsightsPagesProjectSlugSummaryMutationOptions<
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

export function getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.insights)['time-series']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/time-series/{project-slug}/workflows/{workflow-name}/jobs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.insights)['time-series']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.insights['time-series'](toValue(params))
        .workflows(toValue(params2))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.insights)['time-series']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.insights)['time-series']>['workflows']
                >['jobs']['get']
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
                  ReturnType<(typeof client.insights)['time-series']>['workflows']
                >['jobs']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.insights['time-series'](toValue(params))
          .workflows(toValue(params2))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsOrgSlugSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{org-slug}/summary', toValue(params), keyArgs] as const
}

export function getInsightsOrgSlugSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsightsOrgSlugSummaryQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsOrgSlugSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsOrgSlugSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsightsOrgSlugSummaryQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .summary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugBranchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{project-slug}/branches', toValue(params), keyArgs] as const
}

export function getInsightsProjectSlugBranchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsightsProjectSlugBranchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugBranchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsightsProjectSlugBranchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .branches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugFlakyTestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
) {
  return ['insights', '/insights/{project-slug}/flaky-tests', toValue(params)] as const
}

export function getInsightsProjectSlugFlakyTestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['flaky-tests']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsightsProjectSlugFlakyTestsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        ['flaky-tests'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugFlakyTests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugFlakyTestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['flaky-tests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsightsProjectSlugFlakyTestsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          ['flaky-tests'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{project-slug}/workflows', toValue(params), keyArgs] as const
}

export function getInsightsProjectSlugWorkflowsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0],
) {
  return {
    queryKey: computed(() => getInsightsProjectSlugWorkflowsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInsightsProjectSlugWorkflowsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .workflows.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getInsightsProjectSlugWorkflowsWorkflowNameQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .workflows(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugWorkflowsWorkflowName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInsightsProjectSlugWorkflowsWorkflowNameQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .workflows(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}/jobs',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .workflows(toValue(params2))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugWorkflowsWorkflowNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .workflows(toValue(params2))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}/summary',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .workflows(toValue(params2))
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugWorkflowsWorkflowNameSummary<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .workflows(toValue(params2))
          .summary.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}/test-metrics',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .insights(toValue(params))
        .workflows(toValue(params2))
        ['test-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInsightsProjectSlugWorkflowsWorkflowNameTestMetrics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.insights>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.insights>['workflows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .insights(toValue(params))
          .workflows(toValue(params2))
          ['test-metrics'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostJobsJobIdCancelMutationKey() {
  return ['jobs', '/jobs/{job-id}/cancel', 'POST'] as const
}

export function getPostJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.jobs>['cancel']['post']>[1]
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
  const mutationDefaults = getPostJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getMeCollaborationsQueryKey() {
  return ['me', '/me/collaborations'] as const
}

export function getMeCollaborationsQueryOptions(
  options?: Parameters<typeof client.me.collaborations.get>[0],
) {
  return {
    queryKey: getMeCollaborationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.collaborations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMeCollaborations<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.collaborations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.collaborations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.collaborations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.collaborations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeCollaborationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeCollaborationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.collaborations.get({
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

export function getPostOrganizationMutationKey() {
  return ['organization', '/organization', 'POST'] as const
}

export function getPostOrganizationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.organization.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.organization.post>[0]
      options?: Parameters<typeof client.organization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganization<
  TError = Exclude<Awaited<ReturnType<typeof client.organization.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.organization.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.organization.post>[0]
            options?: Parameters<typeof client.organization.post>[1]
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
  const mutationDefaults = getPostOrganizationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationOrgSlugOrIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
) {
  return ['organization', '/organization/{org-slug-or-id}', toValue(params)] as const
}

export function getOrganizationOrgSlugOrIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: Parameters<ReturnType<typeof client.organization>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationOrgSlugOrIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organization(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationOrgSlugOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationOrgSlugOrIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationOrgSlugOrIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organization(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganizationOrgSlugOrIdMutationKey() {
  return ['organization', '/organization/{org-slug-or-id}', 'DELETE'] as const
}

export function getDeleteOrganizationOrgSlugOrIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.organization>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.organization>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationOrgSlugOrIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationOrgSlugOrId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.organization>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.organization>['delete']>[1]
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
  const mutationDefaults = getDeleteOrganizationOrgSlugOrIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostOrganizationOrgSlugOrIdProjectMutationKey() {
  return ['organization', '/organization/{org-slug-or-id}/project', 'POST'] as const
}

export function getPostOrganizationOrgSlugOrIdProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organization>['project']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organization>['project']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationOrgSlugOrIdProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization(toValue(params)).project.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationOrgSlugOrIdProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organization>['project']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organization>['project']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organization>['project']['post']>[1]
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
  const mutationDefaults = getPostOrganizationOrgSlugOrIdProjectMutationOptions<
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

export function getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
) {
  return [
    'organization',
    '/organization/{org-slug-or-id}/url-orb-allow-list',
    toValue(params),
  ] as const
}

export function getOrganizationOrgSlugOrIdUrlOrbAllowListQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organization(toValue(params))
        ['url-orb-allow-list'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationOrgSlugOrIdUrlOrbAllowList<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organization(toValue(params))
          ['url-orb-allow-list'].get({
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

export function getPostOrganizationOrgSlugOrIdUrlOrbAllowListMutationKey() {
  return ['organization', '/organization/{org-slug-or-id}/url-orb-allow-list', 'POST'] as const
}

export function getPostOrganizationOrgSlugOrIdUrlOrbAllowListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationOrgSlugOrIdUrlOrbAllowListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organization(toValue(params))
        ['url-orb-allow-list'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationOrgSlugOrIdUrlOrbAllowList<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.organization>['url-orb-allow-list']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.organization>['url-orb-allow-list']['post']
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
  const mutationDefaults = getPostOrganizationOrgSlugOrIdUrlOrbAllowListMutationOptions<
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

export function getDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdMutationKey() {
  return [
    'organization',
    '/organization/{org-slug-or-id}/url-orb-allow-list/{allow-list-entry-id}',
    'DELETE',
  ] as const
}

export function getDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organization(toValue(params))
        ['url-orb-allow-list'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organization>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']>['delete']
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
    getDeleteOrganizationOrgSlugOrIdUrlOrbAllowListAllowListEntryIdMutationOptions<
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

export function getPipelineQueryKey(options?: Parameters<typeof client.pipeline.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pipeline', '/pipeline', keyArgs] as const
}

export function getPipelineQueryOptions(options?: Parameters<typeof client.pipeline.get>[0]) {
  return {
    queryKey: getPipelineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pipeline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePipeline<
  TData = Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
          ReturnType<typeof getPipelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pipeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPipelineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pipeline.get({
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

export function getPostPipelineContinueMutationKey() {
  return ['pipeline', '/pipeline/continue', 'POST'] as const
}

export function getPostPipelineContinueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.continue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pipeline.continue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pipeline.continue.post>[0]
      options?: Parameters<typeof client.pipeline.continue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPipelineContinueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pipeline.continue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPipelineContinue<
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.continue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.pipeline.continue.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.pipeline.continue.post>[0]
            options?: Parameters<typeof client.pipeline.continue.post>[1]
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
  const mutationDefaults = getPostPipelineContinueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPipelinePipelineIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
) {
  return ['pipeline', '/pipeline/{pipeline-id}', toValue(params)] as const
}

export function getPipelinePipelineIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0],
) {
  return {
    queryKey: computed(() => getPipelinePipelineIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pipeline(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePipelinePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPipelinePipelineIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPipelinePipelineIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pipeline(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPipelinePipelineIdConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
) {
  return ['pipeline', '/pipeline/{pipeline-id}/config', toValue(params)] as const
}

export function getPipelinePipelineIdConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: Parameters<ReturnType<typeof client.pipeline>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getPipelinePipelineIdConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pipeline(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePipelinePipelineIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPipelinePipelineIdConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPipelinePipelineIdConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pipeline(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPipelinePipelineIdWorkflowQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pipeline', '/pipeline/{pipeline-id}/workflow', toValue(params), keyArgs] as const
}

export function getPipelinePipelineIdWorkflowQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0],
) {
  return {
    queryKey: computed(() => getPipelinePipelineIdWorkflowQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pipeline(toValue(params))
        .workflow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePipelinePipelineIdWorkflow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPipelinePipelineIdWorkflowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPipelinePipelineIdWorkflowQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pipeline(toValue(params))
          .workflow.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectProjectSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
) {
  return ['project', '/project/{project-slug}', toValue(params)] as const
}

export function getProjectProjectSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectProjectSlugMutationKey() {
  return ['project', '/project/{project-slug}', 'DELETE'] as const
}

export function getDeleteProjectProjectSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.project>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.project>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectProjectSlugMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectProjectSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.project>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.project>['delete']>[1]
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
  const mutationDefaults = getDeleteProjectProjectSlugMutationOptions<TError, TOnMutateResult>(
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

export function getProjectProjectSlugCheckoutKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/checkout-key', toValue(params), keyArgs] as const
}

export function getProjectProjectSlugCheckoutKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugCheckoutKeyQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        ['checkout-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugCheckoutKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugCheckoutKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugCheckoutKeyQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          ['checkout-key'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectProjectSlugCheckoutKeyMutationKey() {
  return ['project', '/project/{project-slug}/checkout-key', 'POST'] as const
}

export function getPostProjectProjectSlugCheckoutKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[0]
      options?: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectProjectSlugCheckoutKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))
        ['checkout-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectProjectSlugCheckoutKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['checkout-key']['post']>[1]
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
  const mutationDefaults = getPostProjectProjectSlugCheckoutKeyMutationOptions<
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

export function getProjectProjectSlugCheckoutKeyFingerprintQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['checkout-key']>[0]>,
) {
  return [
    'project',
    '/project/{project-slug}/checkout-key/{fingerprint}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectProjectSlugCheckoutKeyFingerprintQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['checkout-key']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugCheckoutKeyFingerprintQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        ['checkout-key'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugCheckoutKeyFingerprint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['checkout-key']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugCheckoutKeyFingerprintQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectProjectSlugCheckoutKeyFingerprintQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          ['checkout-key'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectProjectSlugCheckoutKeyFingerprintMutationKey() {
  return ['project', '/project/{project-slug}/checkout-key/{fingerprint}', 'DELETE'] as const
}

export function getDeleteProjectProjectSlugCheckoutKeyFingerprintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['checkout-key']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectProjectSlugCheckoutKeyFingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))
        ['checkout-key'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectProjectSlugCheckoutKeyFingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['checkout-key']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>['checkout-key']>['delete']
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
  const mutationDefaults = getDeleteProjectProjectSlugCheckoutKeyFingerprintMutationOptions<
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

export function getProjectProjectSlugEnvvarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
) {
  return ['project', '/project/{project-slug}/envvar', toValue(params)] as const
}

export function getProjectProjectSlugEnvvarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['envvar']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugEnvvarQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .envvar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugEnvvar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugEnvvarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['envvar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugEnvvarQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .envvar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectProjectSlugEnvvarMutationKey() {
  return ['project', '/project/{project-slug}/envvar', 'POST'] as const
}

export function getPostProjectProjectSlugEnvvarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project>['envvar']['post']>[0]
      options?: Parameters<ReturnType<typeof client.project>['envvar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectProjectSlugEnvvarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project(toValue(params)).envvar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectProjectSlugEnvvar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.project>['envvar']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['envvar']['post']>[1]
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
  const mutationDefaults = getPostProjectProjectSlugEnvvarMutationOptions<TError, TOnMutateResult>(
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

export function getProjectProjectSlugEnvvarNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['envvar']>[0]>,
) {
  return [
    'project',
    '/project/{project-slug}/envvar/{name}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectProjectSlugEnvvarNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['envvar']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugEnvvarNameQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .envvar(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugEnvvarName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['envvar']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugEnvvarNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugEnvvarNameQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .envvar(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectProjectSlugEnvvarNameMutationKey() {
  return ['project', '/project/{project-slug}/envvar/{name}', 'DELETE'] as const
}

export function getDeleteProjectProjectSlugEnvvarNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['envvar']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectProjectSlugEnvvarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))
        .envvar(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectProjectSlugEnvvarName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['envvar']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>['envvar']>['delete']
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
  const mutationDefaults = getDeleteProjectProjectSlugEnvvarNameMutationOptions<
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

export function getPostProjectProjectSlugJobJobNumberCancelMutationKey() {
  return ['project', '/project/{project-slug}/job/{job-number}/cancel', 'POST'] as const
}

export function getPostProjectProjectSlugJobJobNumberCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['job']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectProjectSlugJobJobNumberCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))
        .job(toValue(params2))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectProjectSlugJobJobNumberCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['job']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>['job']>['cancel']['post']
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
  const mutationDefaults = getPostProjectProjectSlugJobJobNumberCancelMutationOptions<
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

export function getProjectProjectSlugPipelineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/pipeline', toValue(params), keyArgs] as const
}

export function getProjectProjectSlugPipelineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugPipelineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .pipeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugPipeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugPipelineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugPipelineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .pipeline.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectProjectSlugPipelineMutationKey() {
  return ['project', '/project/{project-slug}/pipeline', 'POST'] as const
}

export function getPostProjectProjectSlugPipelineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[0]
      options?: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectProjectSlugPipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project(toValue(params)).pipeline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectProjectSlugPipeline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['pipeline']['post']>[1]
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
  const mutationDefaults = getPostProjectProjectSlugPipelineMutationOptions<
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

export function getProjectProjectSlugPipelineMineQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/pipeline/mine', toValue(params), keyArgs] as const
}

export function getProjectProjectSlugPipelineMineQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugPipelineMineQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .pipeline.mine.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugPipelineMine<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugPipelineMineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugPipelineMineQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .pipeline.mine.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectProjectSlugPipelinePipelineNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['pipeline']>[0]>,
) {
  return [
    'project',
    '/project/{project-slug}/pipeline/{pipeline-number}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectProjectSlugPipelinePipelineNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['pipeline']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugPipelinePipelineNumberQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .pipeline(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugPipelinePipelineNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>['pipeline']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugPipelinePipelineNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectProjectSlugPipelinePipelineNumberQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .pipeline(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectProjectSlugScheduleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/schedule', toValue(params), keyArgs] as const
}

export function getProjectProjectSlugScheduleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectProjectSlugScheduleQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))
        .schedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProjectSlugSchedule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProjectSlugScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectProjectSlugScheduleQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))
          .schedule.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectProjectSlugScheduleMutationKey() {
  return ['project', '/project/{project-slug}/schedule', 'POST'] as const
}

export function getPostProjectProjectSlugScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.project>['schedule']['post']>[0]
      options?: Parameters<ReturnType<typeof client.project>['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectProjectSlugScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.project(toValue(params)).schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectProjectSlugSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.project>['schedule']['post']>[0]
            options?: Parameters<ReturnType<typeof client.project>['schedule']['post']>[1]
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
  const mutationDefaults = getPostProjectProjectSlugScheduleMutationOptions<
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

export function getScheduleScheduleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
) {
  return ['schedule', '/schedule/{schedule-id}', toValue(params)] as const
}

export function getScheduleScheduleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: Parameters<ReturnType<typeof client.schedule>['get']>[0],
) {
  return {
    queryKey: computed(() => getScheduleScheduleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schedule(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScheduleScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduleScheduleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScheduleScheduleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schedule(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteScheduleScheduleIdMutationKey() {
  return ['schedule', '/schedule/{schedule-id}', 'DELETE'] as const
}

export function getDeleteScheduleScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScheduleScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScheduleScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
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
  const mutationDefaults = getDeleteScheduleScheduleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchScheduleScheduleIdMutationKey() {
  return ['schedule', '/schedule/{schedule-id}', 'PATCH'] as const
}

export function getPatchScheduleScheduleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.schedule>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.schedule>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchScheduleScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.schedule>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.schedule>['patch']>[1]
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
  const mutationDefaults = getPatchScheduleScheduleIdMutationOptions<TError, TOnMutateResult>(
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

export function getUserIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>) {
  return ['user', '/user/{id}', toValue(params)] as const
}

export function getUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWorkflowIdApproveApprovalRequestIdMutationKey() {
  return ['workflow', '/workflow/{id}/approve/{approval_request_id}', 'POST'] as const
}

export function getPostWorkflowIdApproveApprovalRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workflow>['approve']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowIdApproveApprovalRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .workflow(toValue(params))
        .approve(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkflowIdApproveApprovalRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.workflow>['approve']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.workflow>['approve']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workflow>['approve']>['post']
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
  const mutationDefaults = getPostWorkflowIdApproveApprovalRequestIdMutationOptions<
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

export function getPostWorkflowIdCancelMutationKey() {
  return ['workflow', '/workflow/{id}/cancel', 'POST'] as const
}

export function getPostWorkflowIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflow(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkflowIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflow>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workflow>['cancel']['post']>[1]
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
  const mutationDefaults = getPostWorkflowIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWorkflowIdJobQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
) {
  return ['workflow', '/workflow/{id}/job', toValue(params)] as const
}

export function getWorkflowIdJobQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowIdJobQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflow(toValue(params))
        .job.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowIdJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowIdJobQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkflowIdJobQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workflow(toValue(params))
          .job.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostWorkflowIdRerunMutationKey() {
  return ['workflow', '/workflow/{id}/rerun', 'POST'] as const
}

export function getPostWorkflowIdRerunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[0]
      options?: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowIdRerunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflow(toValue(params)).rerun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkflowIdRerun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflow>['rerun']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[0]
            options?: Parameters<ReturnType<typeof client.workflow>['rerun']['post']>[1]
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
  const mutationDefaults = getPostWorkflowIdRerunMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrgOrgIDOidcCustomClaimsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
) {
  return ['org', '/org/{orgID}/oidc-custom-claims', toValue(params)] as const
}

export function getOrgOrgIDOidcCustomClaimsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIDOidcCustomClaimsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        ['oidc-custom-claims'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIDOidcCustomClaims<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIDOidcCustomClaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrgOrgIDOidcCustomClaimsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          ['oidc-custom-claims'].get({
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

export function getDeleteOrgOrgIDOidcCustomClaimsMutationKey() {
  return ['org', '/org/{orgID}/oidc-custom-claims', 'DELETE'] as const
}

export function getDeleteOrgOrgIDOidcCustomClaimsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[0]
      options: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIDOidcCustomClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        ['oidc-custom-claims'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIDOidcCustomClaims<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[0]
            options: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['delete']>[1]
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
  const mutationDefaults = getDeleteOrgOrgIDOidcCustomClaimsMutationOptions<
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

export function getPatchOrgOrgIDOidcCustomClaimsMutationKey() {
  return ['org', '/org/{orgID}/oidc-custom-claims', 'PATCH'] as const
}

export function getPatchOrgOrgIDOidcCustomClaimsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgOrgIDOidcCustomClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        ['oidc-custom-claims'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgOrgIDOidcCustomClaims<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['patch']>[1]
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
  const mutationDefaults = getPatchOrgOrgIDOidcCustomClaimsMutationOptions<TError, TOnMutateResult>(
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

export function getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return [
    'org',
    '/org/{orgID}/project/{projectID}/oidc-custom-claims',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        ['oidc-custom-claims'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrgOrgIDProjectProjectIDOidcCustomClaims<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .org(toValue(params))
          .project(toValue(params2))
          ['oidc-custom-claims'].get({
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

export function getDeleteOrgOrgIDProjectProjectIDOidcCustomClaimsMutationKey() {
  return ['org', '/org/{orgID}/project/{projectID}/oidc-custom-claims', 'DELETE'] as const
}

export function getDeleteOrgOrgIDProjectProjectIDOidcCustomClaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrgOrgIDProjectProjectIDOidcCustomClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        ['oidc-custom-claims'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrgOrgIDProjectProjectIDOidcCustomClaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['delete']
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
  const mutationDefaults = getDeleteOrgOrgIDProjectProjectIDOidcCustomClaimsMutationOptions<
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

export function getPatchOrgOrgIDProjectProjectIDOidcCustomClaimsMutationKey() {
  return ['org', '/org/{orgID}/project/{projectID}/oidc-custom-claims', 'PATCH'] as const
}

export function getPatchOrgOrgIDProjectProjectIDOidcCustomClaimsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOrgOrgIDProjectProjectIDOidcCustomClaimsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .org(toValue(params))
        .project(toValue(params2))
        ['oidc-custom-claims'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOrgOrgIDProjectProjectIDOidcCustomClaims<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.org>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.org>['project']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['patch']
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
  const mutationDefaults = getPatchOrgOrgIDProjectProjectIDOidcCustomClaimsMutationOptions<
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

export function getOwnerOwnerIDContextContextDecisionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/decision',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getOwnerOwnerIDContextContextDecisionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOwnerOwnerIDContextContextDecisionQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        .decision.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnerOwnerIDContextContextDecision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnerOwnerIDContextContextDecisionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOwnerOwnerIDContextContextDecisionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owner(toValue(params))
          .context(toValue(params2))
          .decision.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOwnerOwnerIDContextContextDecisionMutationKey() {
  return ['owner', '/owner/{ownerID}/context/{context}/decision', 'POST'] as const
}

export function getPostOwnerOwnerIDContextContextDecisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOwnerOwnerIDContextContextDecisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        .decision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOwnerOwnerIDContextContextDecision<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['decision']['post']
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
  const mutationDefaults = getPostOwnerOwnerIDContextContextDecisionMutationOptions<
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

export function getOwnerOwnerIDContextContextDecisionSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/decision/settings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOwnerOwnerIDContextContextDecisionSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOwnerOwnerIDContextContextDecisionSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        .decision.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnerOwnerIDContextContextDecisionSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.owner>['context']
                >['decision']['settings']['get']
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
                  ReturnType<typeof client.owner>['context']
                >['decision']['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnerOwnerIDContextContextDecisionSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOwnerOwnerIDContextContextDecisionSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owner(toValue(params))
          .context(toValue(params2))
          .decision.settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchOwnerOwnerIDContextContextDecisionSettingsMutationKey() {
  return ['owner', '/owner/{ownerID}/context/{context}/decision/settings', 'PATCH'] as const
}

export function getPatchOwnerOwnerIDContextContextDecisionSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchOwnerOwnerIDContextContextDecisionSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        .decision.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchOwnerOwnerIDContextContextDecisionSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.owner>['context']
                >['decision']['settings']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.owner>['context']
              >['decision']['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.owner>['context']
              >['decision']['settings']['patch']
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
  const mutationDefaults = getPatchOwnerOwnerIDContextContextDecisionSettingsMutationOptions<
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

export function getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0]
  >,
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/decision/{decisionID}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOwnerOwnerIDContextContextDecisionDecisionIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        .decision(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnerOwnerIDContextContextDecisionDecisionID<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.owner>['context']>['decision']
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
                  ReturnType<ReturnType<typeof client.owner>['context']>['decision']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owner(toValue(params))
          .context(toValue(params2))
          .decision(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0]
  >,
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/decision/{decisionID}/policy-bundle',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']
    >['policy-bundle']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        .decision(toValue(params3))
        ['policy-bundle'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']
        >['policy-bundle']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']
        >['policy-bundle']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.owner>['context']>['decision']
                >['policy-bundle']['get']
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
                  ReturnType<ReturnType<typeof client.owner>['context']>['decision']
                >['policy-bundle']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.owner>['context']>['decision']
      >['policy-bundle']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owner(toValue(params))
          .context(toValue(params2))
          .decision(toValue(params3))
          ['policy-bundle'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOwnerOwnerIDContextContextPolicyBundleQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/policy-bundle',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOwnerOwnerIDContextContextPolicyBundleQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOwnerOwnerIDContextContextPolicyBundleQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        ['policy-bundle'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnerOwnerIDContextContextPolicyBundle<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOwnerOwnerIDContextContextPolicyBundleQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owner(toValue(params))
          .context(toValue(params2))
          ['policy-bundle'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOwnerOwnerIDContextContextPolicyBundleMutationKey() {
  return ['owner', '/owner/{ownerID}/context/{context}/policy-bundle', 'POST'] as const
}

export function getPostOwnerOwnerIDContextContextPolicyBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOwnerOwnerIDContextContextPolicyBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        ['policy-bundle'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOwnerOwnerIDContextContextPolicyBundle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['post']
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
  const mutationDefaults = getPostOwnerOwnerIDContextContextPolicyBundleMutationOptions<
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

export function getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0]
  >,
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/policy-bundle/{policyName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .owner(toValue(params))
        .context(toValue(params2))
        ['policy-bundle'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOwnerOwnerIDContextContextPolicyBundlePolicyName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.owner>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.owner>['context']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']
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
                  ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .owner(toValue(params))
          .context(toValue(params2))
          ['policy-bundle'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContextQueryKey(options?: Parameters<typeof client.context.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['context', '/context', keyArgs] as const
}

export function getContextQueryOptions(options?: Parameters<typeof client.context.get>[0]) {
  return {
    queryKey: getContextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.context.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useContext<
  TData = Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.context.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
          ReturnType<typeof getContextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.context.get({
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

export function getPostContextMutationKey() {
  return ['context', '/context', 'POST'] as const
}

export function getPostContextMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.context.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.context.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.context.post>[0]
      options?: Parameters<typeof client.context.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.context.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContext<
  TError = Exclude<Awaited<ReturnType<typeof client.context.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.context.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.context.post>[0]
            options?: Parameters<typeof client.context.post>[1]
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
  const mutationDefaults = getPostContextMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContextContextIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
) {
  return ['context', '/context/{context_id}', toValue(params)] as const
}

export function getContextContextIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: Parameters<ReturnType<typeof client.context>['get']>[0],
) {
  return {
    queryKey: computed(() => getContextContextIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .context(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContextContextId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContextContextIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContextContextIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .context(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteContextContextIdMutationKey() {
  return ['context', '/context/{context_id}', 'DELETE'] as const
}

export function getDeleteContextContextIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.context>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.context>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContextContextIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.context(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContextContextId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.context>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.context>['delete']>[1]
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
  const mutationDefaults = getDeleteContextContextIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContextContextIdEnvironmentVariableQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'context',
    '/context/{context_id}/environment-variable',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContextContextIdEnvironmentVariableQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0],
) {
  return {
    queryKey: computed(() => getContextContextIdEnvironmentVariableQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .context(toValue(params))
        ['environment-variable'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContextContextIdEnvironmentVariable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContextContextIdEnvironmentVariableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getContextContextIdEnvironmentVariableQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .context(toValue(params))
          ['environment-variable'].get({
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

export function getPutContextContextIdEnvironmentVariableEnvVarNameMutationKey() {
  return ['context', '/context/{context_id}/environment-variable/{env_var_name}', 'PUT'] as const
}

export function getPutContextContextIdEnvironmentVariableEnvVarNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.context>['environment-variable']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContextContextIdEnvironmentVariableEnvVarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .context(toValue(params))
        ['environment-variable'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContextContextIdEnvironmentVariableEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.context>['environment-variable']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['put']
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
  const mutationDefaults = getPutContextContextIdEnvironmentVariableEnvVarNameMutationOptions<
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

export function getDeleteContextContextIdEnvironmentVariableEnvVarNameMutationKey() {
  return ['context', '/context/{context_id}/environment-variable/{env_var_name}', 'DELETE'] as const
}

export function getDeleteContextContextIdEnvironmentVariableEnvVarNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.context>['environment-variable']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContextContextIdEnvironmentVariableEnvVarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .context(toValue(params))
        ['environment-variable'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContextContextIdEnvironmentVariableEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.context>['environment-variable']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.context>['environment-variable']>['delete']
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
  const mutationDefaults = getDeleteContextContextIdEnvironmentVariableEnvVarNameMutationOptions<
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

export function getContextContextIdRestrictionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
) {
  return ['context', '/context/{context_id}/restrictions', toValue(params)] as const
}

export function getContextContextIdRestrictionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: Parameters<ReturnType<typeof client.context>['restrictions']['get']>[0],
) {
  return {
    queryKey: computed(() => getContextContextIdRestrictionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .context(toValue(params))
        .restrictions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useContextContextIdRestrictions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContextContextIdRestrictionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['restrictions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getContextContextIdRestrictionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .context(toValue(params))
          .restrictions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostContextContextIdRestrictionsMutationKey() {
  return ['context', '/context/{context_id}/restrictions', 'POST'] as const
}

export function getPostContextContextIdRestrictionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContextContextIdRestrictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.context(toValue(params)).restrictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContextContextIdRestrictions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.context>['restrictions']['post']>[1]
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
  const mutationDefaults = getPostContextContextIdRestrictionsMutationOptions<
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

export function getDeleteContextContextIdRestrictionsRestrictionIdMutationKey() {
  return ['context', '/context/{context_id}/restrictions/{restriction_id}', 'DELETE'] as const
}

export function getDeleteContextContextIdRestrictionsRestrictionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.context>['restrictions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContextContextIdRestrictionsRestrictionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .context(toValue(params))
        .restrictions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContextContextIdRestrictionsRestrictionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.context>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.context>['restrictions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.context>['restrictions']>['delete']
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
  const mutationDefaults = getDeleteContextContextIdRestrictionsRestrictionIdMutationOptions<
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

export function getProjectProviderOrganizationProjectSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return [
    'project',
    '/project/{provider}/{organization}/{project}/settings',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectProviderOrganizationProjectSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectProviderOrganizationProjectSettingsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectProviderOrganizationProjectSettings<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectProviderOrganizationProjectSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectProviderOrganizationProjectSettingsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))(toValue(params3))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchProjectProviderOrganizationProjectSettingsMutationKey() {
  return ['project', '/project/{provider}/{organization}/{project}/settings', 'PATCH'] as const
}

export function getPatchProjectProviderOrganizationProjectSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectProviderOrganizationProjectSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectProviderOrganizationProjectSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['patch']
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
  const mutationDefaults = getPatchProjectProviderOrganizationProjectSettingsMutationOptions<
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

export function getOrganizationsOrgIdGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{org_id}/groups', toValue(params), keyArgs] as const
}

export function getOrganizationsOrgIdGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdGroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdGroupsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostOrganizationsOrgIdGroupsMutationKey() {
  return ['organizations', '/organizations/{org_id}/groups', 'POST'] as const
}

export function getPostOrganizationsOrgIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrgIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations(toValue(params)).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrgIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.organizations>['groups']['post']>[1]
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
  const mutationDefaults = getPostOrganizationsOrgIdGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getOrganizationsOrgIdGroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['groups']>[0]>,
) {
  return [
    'organizations',
    '/organizations/{org_id}/groups/{group_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrgIdGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrganizationsOrgIdGroupsGroupIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrganizationsOrgIdGroupsGroupIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteOrganizationsOrgIdGroupsGroupIdMutationKey() {
  return ['organizations', '/organizations/{org_id}/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteOrganizationsOrgIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOrganizationsOrgIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .groups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOrganizationsOrgIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.organizations>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.organizations>['groups']>['delete']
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
  const mutationDefaults = getDeleteOrganizationsOrgIdGroupsGroupIdMutationOptions<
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

export function getPostOrganizationsOrgIdUsageExportJobMutationKey() {
  return ['organizations', '/organizations/{org_id}/usage_export_job', 'POST'] as const
}

export function getPostOrganizationsOrgIdUsageExportJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[0]
      options?: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsOrgIdUsageExportJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .usage_export_job.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationsOrgIdUsageExportJob<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.organizations>['usage_export_job']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.organizations>['usage_export_job']['post']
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
  const mutationDefaults = getPostOrganizationsOrgIdUsageExportJobMutationOptions<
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

export function getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0]
  >,
) {
  return [
    'organizations',
    '/organizations/{org_id}/usage_export_job/{usage_export_job_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .organizations(toValue(params))
        .usage_export_job(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrganizationsOrgIdUsageExportJobUsageExportJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.organizations>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .organizations(toValue(params))
          .usage_export_job(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectProviderOrganizationProjectPipelineRunMutationKey() {
  return ['project', '/project/{provider}/{organization}/{project}/pipeline/run', 'POST'] as const
}

export function getPostProjectProviderOrganizationProjectPipelineRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectProviderOrganizationProjectPipelineRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .pipeline.run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectProviderOrganizationProjectPipelineRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['pipeline']['run']['post']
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
  const mutationDefaults = getPostProjectProviderOrganizationProjectPipelineRunMutationOptions<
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

export function getProjectsProjectIdPipelineDefinitionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{project_id}/pipeline-definitions', toValue(params)] as const
}

export function getProjectsProjectIdPipelineDefinitionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdPipelineDefinitionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdPipelineDefinitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdPipelineDefinitionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdPipelineDefinitionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          ['pipeline-definitions'].get({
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

export function getPostProjectsProjectIdPipelineDefinitionsMutationKey() {
  return ['projects', '/projects/{project_id}/pipeline-definitions', 'POST'] as const
}

export function getPostProjectsProjectIdPipelineDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdPipelineDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdPipelineDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['pipeline-definitions']['post']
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
  const mutationDefaults = getPostProjectsProjectIdPipelineDefinitionsMutationOptions<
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

export function getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          ['pipeline-definitions'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    'DELETE',
  ] as const
}

export function getDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['delete']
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
    getDeleteProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationOptions<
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

export function getPatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    'PATCH',
  ] as const
}

export function getPatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['patch']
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
    getPatchProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdMutationOptions<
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

export function getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'](toValue(params2))
        .triggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>['pipeline-definitions']
                >['triggers']['get']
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
                  ReturnType<typeof client.projects>['pipeline-definitions']
                >['triggers']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          ['pipeline-definitions'](toValue(params2))
          .triggers.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersMutationKey() {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
    'POST',
  ] as const
}

export function getPostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['pipeline-definitions'](toValue(params2))
        .triggers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>['pipeline-definitions']
                >['triggers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>['pipeline-definitions']
              >['triggers']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.projects>['pipeline-definitions']
              >['triggers']['post']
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
    getPostProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersMutationOptions<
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

export function getProjectsProjectIdTriggersTriggerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
) {
  return [
    'projects',
    '/projects/{project_id}/triggers/{trigger_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdTriggersTriggerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTriggersTriggerIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .triggers(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsProjectIdTriggersTriggerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTriggersTriggerIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTriggersTriggerIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .triggers(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdTriggersTriggerIdMutationKey() {
  return ['projects', '/projects/{project_id}/triggers/{trigger_id}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdTriggersTriggerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdTriggersTriggerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .triggers(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdTriggersTriggerIdMutationOptions<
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

export function getPatchProjectsProjectIdTriggersTriggerIdMutationKey() {
  return ['projects', '/projects/{project_id}/triggers/{trigger_id}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdTriggersTriggerIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdTriggersTriggerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(toValue(params))
        .triggers(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdTriggersTriggerId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['triggers']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']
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
  const mutationDefaults = getPatchProjectsProjectIdTriggersTriggerIdMutationOptions<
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

export function getPostProjectsProjectIdRollbackMutationKey() {
  return ['projects', '/projects/{project_id}/rollback', 'POST'] as const
}

export function getPostProjectsProjectIdRollbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdRollbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(toValue(params)).rollback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdRollback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['rollback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.projects>['rollback']['post']>[1]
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
  const mutationDefaults = getPostProjectsProjectIdRollbackMutationOptions<TError, TOnMutateResult>(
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

export function getDeployEnvironmentsQueryKey(
  options: Parameters<typeof client.deploy.environments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/environments', keyArgs] as const
}

export function getDeployEnvironmentsQueryOptions(
  options: Parameters<typeof client.deploy.environments.get>[0],
) {
  return {
    queryKey: getDeployEnvironmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploy.environments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeployEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploy.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.environments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.deploy.environments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.deploy.environments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeployEnvironmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deploy.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeployEnvironmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploy.environments.get({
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

export function getDeployEnvironmentsEnvironmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.environments>[0]>,
) {
  return ['deploy', '/deploy/environments/{environment_id}', toValue(params)] as const
}

export function getDeployEnvironmentsEnvironmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.environments>[0]>,
  options?: Parameters<ReturnType<typeof client.deploy.environments>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeployEnvironmentsEnvironmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploy
        .environments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeployEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.environments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeployEnvironmentsEnvironmentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeployEnvironmentsEnvironmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploy
          .environments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeployComponentsQueryKey(
  options: Parameters<typeof client.deploy.components.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/components', keyArgs] as const
}

export function getDeployComponentsQueryOptions(
  options: Parameters<typeof client.deploy.components.get>[0],
) {
  return {
    queryKey: getDeployComponentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploy.components.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDeployComponents<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploy.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.components.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.deploy.components.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.deploy.components.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeployComponentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deploy.components.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDeployComponentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploy.components.get({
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

export function getDeployComponentsComponentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.components>[0]>,
) {
  return ['deploy', '/deploy/components/{component_id}', toValue(params)] as const
}

export function getDeployComponentsComponentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.components>[0]>,
  options?: Parameters<ReturnType<typeof client.deploy.components>['get']>[0],
) {
  return {
    queryKey: computed(() => getDeployComponentsComponentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploy
        .components(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeployComponentsComponentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.components>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeployComponentsComponentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy.components>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDeployComponentsComponentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploy
          .components(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeployComponentsComponentIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.components>[0]>,
  options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/components/{component_id}/versions', toValue(params), keyArgs] as const
}

export function getDeployComponentsComponentIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.components>[0]>,
  options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getDeployComponentsComponentIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.deploy
        .components(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDeployComponentsComponentIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deploy.components>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDeployComponentsComponentIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDeployComponentsComponentIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.deploy
          .components(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWebhookQueryKey(options: Parameters<typeof client.webhook.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook', keyArgs] as const
}

export function getWebhookQueryOptions(options: Parameters<typeof client.webhook.get>[0]) {
  return {
    queryKey: getWebhookQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webhook.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebhook<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
          ReturnType<typeof getWebhookQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebhookQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webhook.get({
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

export function getPostWebhookMutationKey() {
  return ['webhook', '/webhook', 'POST'] as const
}

export function getPostWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhook.post>[0]
      options?: Parameters<typeof client.webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhook.post>[0]
            options?: Parameters<typeof client.webhook.post>[1]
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
  const mutationDefaults = getPostWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWebhookWebhookIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>,
) {
  return ['webhook', '/webhook/{webhook_id}', toValue(params)] as const
}

export function getWebhookWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>,
  options?: Parameters<ReturnType<typeof client.webhook>['get']>[0],
) {
  return {
    queryKey: computed(() => getWebhookWebhookIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .webhook(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWebhookWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWebhookWebhookIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWebhookWebhookIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .webhook(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutWebhookWebhookIdMutationKey() {
  return ['webhook', '/webhook/{webhook_id}', 'PUT'] as const
}

export function getPutWebhookWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.webhook>['put']>[0]
      options?: Parameters<ReturnType<typeof client.webhook>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWebhookWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.webhook>['put']>[0]
            options?: Parameters<ReturnType<typeof client.webhook>['put']>[1]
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
  const mutationDefaults = getPutWebhookWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteWebhookWebhookIdMutationKey() {
  return ['webhook', '/webhook/{webhook_id}', 'DELETE'] as const
}

export function getDeleteWebhookWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.webhook>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.webhook>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWebhookWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhook(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.webhook>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.webhook>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.webhook>['delete']>[1]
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
  const mutationDefaults = getDeleteWebhookWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOtelExportersQueryKey(options: Parameters<typeof client.otel.exporters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['otel', '/otel/exporters', keyArgs] as const
}

export function getOtelExportersQueryOptions(
  options: Parameters<typeof client.otel.exporters.get>[0],
) {
  return {
    queryKey: getOtelExportersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.otel.exporters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOtelExporters<
  TData = Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
          ReturnType<typeof getOtelExportersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.otel.exporters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOtelExportersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.otel.exporters.get({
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

export function getPostOtelExportersMutationKey() {
  return ['otel', '/otel/exporters', 'POST'] as const
}

export function getPostOtelExportersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.otel.exporters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.otel.exporters.post>[0]
      options?: Parameters<typeof client.otel.exporters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOtelExportersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otel.exporters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOtelExporters<
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.otel.exporters.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.otel.exporters.post>[0]
            options?: Parameters<typeof client.otel.exporters.post>[1]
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
  const mutationDefaults = getPostOtelExportersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteOtelExportersOtelExporterIdMutationKey() {
  return ['otel', '/otel/exporters/{otel_exporter_id}', 'DELETE'] as const
}

export function getDeleteOtelExportersOtelExporterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.otel.exporters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOtelExportersOtelExporterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.otel.exporters(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOtelExportersOtelExporterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.otel.exporters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.otel.exporters>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.otel.exporters>['delete']>[1]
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
  const mutationDefaults = getDeleteOtelExportersOtelExporterIdMutationOptions<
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

export function getPipelinePipelineIdValuesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
) {
  return ['pipeline', '/pipeline/{pipeline_id}/values', toValue(params)] as const
}

export function getPipelinePipelineIdValuesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: Parameters<ReturnType<typeof client.pipeline>['values']['get']>[0],
) {
  return {
    queryKey: computed(() => getPipelinePipelineIdValuesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .pipeline(toValue(params))
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePipelinePipelineIdValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.pipeline>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPipelinePipelineIdValuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['values']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPipelinePipelineIdValuesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .pipeline(toValue(params))
          .values.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWorkflowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
) {
  return ['workflow', '/workflow/{id}', toValue(params)] as const
}

export function getWorkflowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  options?: Parameters<ReturnType<typeof client.workflow>['get']>[0],
) {
  return {
    queryKey: computed(() => getWorkflowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .workflow(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.workflow>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWorkflowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflow>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWorkflowIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .workflow(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJobsJobIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>) {
  return ['jobs', '/jobs/{job_id}', toValue(params)] as const
}

export function getJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getJobsJobIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJobsJobIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
