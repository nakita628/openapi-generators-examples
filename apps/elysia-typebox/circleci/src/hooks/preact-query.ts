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
  params: Parameters<typeof client.insights.pages>[0],
  options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/pages/{project-slug}/summary', params, keyArgs] as const
}

export function getInsightsPagesProjectSlugSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.pages>[0],
  options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsPagesProjectSlugSummaryQueryKey>
  >({
    queryKey: getInsightsPagesProjectSlugSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights
        .pages(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights.pages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsPagesProjectSlugSummaryQueryKey>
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
      ...getInsightsPagesProjectSlugSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsPagesProjectSlugSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.pages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights.pages>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsPagesProjectSlugSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights.pages>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsPagesProjectSlugSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.insights.pages>[0]) {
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
      const { data, error } = await client.insights.pages(params).summary.post(body, options)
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
  params: Parameters<typeof client.insights.pages>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<(typeof client.insights)['time-series']>[0],
  params2: Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/time-series/{project-slug}/workflows/{workflow-name}/jobs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryOptions<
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
  params: Parameters<(typeof client.insights)['time-series']>[0],
  params2: Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.insights)['time-series']>['workflows']>['jobs']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey>
  >({
    queryKey: getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights['time-series'](params)
        .workflows(params2)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<(typeof client.insights)['time-series']>[0],
  params2: Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey>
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
      ...getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobs<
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
  params: Parameters<(typeof client.insights)['time-series']>[0],
  params2: Parameters<ReturnType<(typeof client.insights)['time-series']>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getInsightsTimeSeriesProjectSlugWorkflowsWorkflowNameJobsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsOrgSlugSummaryQueryKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{org-slug}/summary', params, keyArgs] as const
}

export function getInsightsOrgSlugSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsOrgSlugSummaryQueryKey>
  >({
    queryKey: getInsightsOrgSlugSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsOrgSlugSummaryQueryKey>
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
      ...getInsightsOrgSlugSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsOrgSlugSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsOrgSlugSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsOrgSlugSummaryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugBranchesQueryKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{project-slug}/branches', params, keyArgs] as const
}

export function getInsightsProjectSlugBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsProjectSlugBranchesQueryKey>
  >({
    queryKey: getInsightsProjectSlugBranchesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .branches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugBranchesQueryKey>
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
      ...getInsightsProjectSlugBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugBranches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['branches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['branches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugBranchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugFlakyTestsQueryKey(
  params: Parameters<typeof client.insights>[0],
) {
  return ['insights', '/insights/{project-slug}/flaky-tests', params] as const
}

export function getInsightsProjectSlugFlakyTestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['flaky-tests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsProjectSlugFlakyTestsQueryKey>
  >({
    queryKey: getInsightsProjectSlugFlakyTestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        ['flaky-tests'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugFlakyTestsQueryKey>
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
      ...getInsightsProjectSlugFlakyTestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugFlakyTests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['flaky-tests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugFlakyTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['flaky-tests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugFlakyTestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsQueryKey(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/{project-slug}/workflows', params, keyArgs] as const
}

export function getInsightsProjectSlugWorkflowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsProjectSlugWorkflowsQueryKey>
  >({
    queryKey: getInsightsProjectSlugWorkflowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .workflows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugWorkflowsQueryKey>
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
      ...getInsightsProjectSlugWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugWorkflows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['workflows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights>['workflows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugWorkflowsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameQueryKey(
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameQueryOptions<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameQueryKey>
  >({
    queryKey: getInsightsProjectSlugWorkflowsWorkflowNameQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .workflows(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameQueryKey>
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
      ...getInsightsProjectSlugWorkflowsWorkflowNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugWorkflowsWorkflowName<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.insights>['workflows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugWorkflowsWorkflowNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey(
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}/jobs',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryOptions<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey>
  >({
    queryKey: getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .workflows(params2)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey>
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
      ...getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugWorkflowsWorkflowNameJobs<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugWorkflowsWorkflowNameJobsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey(
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}/summary',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryOptions<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.insights>['workflows']>['summary']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey>
  >({
    queryKey: getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .workflows(params2)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey>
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
      ...getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugWorkflowsWorkflowNameSummary<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryKey>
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
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugWorkflowsWorkflowNameSummaryQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey(
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/{project-slug}/workflows/{workflow-name}/test-metrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryOptions<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.insights>['workflows']>['test-metrics']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey>
  >({
    queryKey: getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .insights(params)
        .workflows(params2)
        ['test-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey>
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
      ...getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsProjectSlugWorkflowsWorkflowNameTestMetrics<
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
  params: Parameters<typeof client.insights>[0],
  params2: Parameters<ReturnType<typeof client.insights>['workflows']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getInsightsProjectSlugWorkflowsWorkflowNameTestMetricsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.jobs>[0]) {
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
      const { data, error } = await client.jobs(params).cancel.post(body, options)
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
  params: Parameters<typeof client.jobs>[0],
  options?: {
    mutation?: Omit<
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

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeCollaborationsQueryKey() {
  return ['me', '/me/collaborations'] as const
}

export function getMeCollaborationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.collaborations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.collaborations.get>>['error'], null>,
>(options?: Parameters<typeof client.me.collaborations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeCollaborationsQueryKey>
  >({
    queryKey: getMeCollaborationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.collaborations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeCollaborationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeCollaborations<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.collaborations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.collaborations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.collaborations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeCollaborationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.collaborations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeCollaborationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.organization.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.organization.post>[0]
          options?: Parameters<typeof client.organization.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.organization>[0],
) {
  return ['organization', '/organization/{org-slug-or-id}', params] as const
}

export function getOrganizationOrgSlugOrIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: Parameters<ReturnType<typeof client.organization>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationOrgSlugOrIdQueryKey>
  >({
    queryKey: getOrganizationOrgSlugOrIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organization(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organization>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationOrgSlugOrIdQueryKey>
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
      ...getOrganizationOrgSlugOrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationOrgSlugOrId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organization>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationOrgSlugOrIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationOrgSlugOrIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organization>[0]) {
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
      const { data, error } = await client.organization(params).delete(body, options)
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
  params: Parameters<typeof client.organization>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organization>[0]) {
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
      const { data, error } = await client.organization(params).project.post(body, options)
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
  params: Parameters<typeof client.organization>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organization>[0],
) {
  return ['organization', '/organization/{org-slug-or-id}/url-orb-allow-list', params] as const
}

export function getOrganizationOrgSlugOrIdUrlOrbAllowListQueryOptions<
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
  params: Parameters<typeof client.organization>[0],
  options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey>
  >({
    queryKey: getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organization(params)
        ['url-orb-allow-list'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organization>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey>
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
      ...getOrganizationOrgSlugOrIdUrlOrbAllowListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationOrgSlugOrIdUrlOrbAllowList<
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
  params: Parameters<typeof client.organization>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationOrgSlugOrIdUrlOrbAllowListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationOrgSlugOrIdUrlOrbAllowListQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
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
>(params: Parameters<typeof client.organization>[0]) {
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
        .organization(params)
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
  params: Parameters<typeof client.organization>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.organization>['url-orb-allow-list']['post']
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
  params: Parameters<typeof client.organization>[0],
  params2: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']>[0],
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
        .organization(params)
        ['url-orb-allow-list'](params2)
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
  params: Parameters<typeof client.organization>[0],
  params2: Parameters<ReturnType<typeof client.organization>['url-orb-allow-list']>[0],
  options?: {
    mutation?: Omit<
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

export function getPipelineQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.get>>['error'], null>,
>(options?: Parameters<typeof client.pipeline.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPipelineQueryKey>
  >({
    queryKey: getPipelineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pipeline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePipeline<
  TData = Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPipelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pipeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPipelineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePipeline<
  TData = Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pipeline.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.pipeline.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPipelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pipeline.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPipelineQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pipeline.continue.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pipeline.continue.post>[0]
          options?: Parameters<typeof client.pipeline.continue.post>[1]
        },
        TOnMutateResult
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

export function getPipelinePipelineIdQueryKey(params: Parameters<typeof client.pipeline>[0]) {
  return ['pipeline', '/pipeline/{pipeline-id}', params] as const
}

export function getPipelinePipelineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPipelinePipelineIdQueryKey>
  >({
    queryKey: getPipelinePipelineIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pipeline(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePipelinePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPipelinePipelineIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePipelinePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPipelinePipelineIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPipelinePipelineIdConfigQueryKey(params: Parameters<typeof client.pipeline>[0]) {
  return ['pipeline', '/pipeline/{pipeline-id}/config', params] as const
}

export function getPipelinePipelineIdConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: Parameters<ReturnType<typeof client.pipeline>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPipelinePipelineIdConfigQueryKey>
  >({
    queryKey: getPipelinePipelineIdConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pipeline(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdConfigQueryKey>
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
      ...getPipelinePipelineIdConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePipelinePipelineIdConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPipelinePipelineIdConfigQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPipelinePipelineIdWorkflowQueryKey(
  params: Parameters<typeof client.pipeline>[0],
  options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pipeline', '/pipeline/{pipeline-id}/workflow', params, keyArgs] as const
}

export function getPipelinePipelineIdWorkflowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPipelinePipelineIdWorkflowQueryKey>
  >({
    queryKey: getPipelinePipelineIdWorkflowQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pipeline(params)
        .workflow.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdWorkflowQueryKey>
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
      ...getPipelinePipelineIdWorkflowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePipelinePipelineIdWorkflow<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['workflow']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdWorkflowQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['workflow']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPipelinePipelineIdWorkflowQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectProjectSlugQueryKey(params: Parameters<typeof client.project>[0]) {
  return ['project', '/project/{project-slug}', params] as const
}

export function getProjectProjectSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugQueryKey>
  >({
    queryKey: getProjectProjectSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectProjectSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectProjectSlugQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteProjectProjectSlugMutationKey() {
  return ['project', '/project/{project-slug}', 'DELETE'] as const
}

export function getDeleteProjectProjectSlugMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.project>[0]) {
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
      const { data, error } = await client.project(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectProjectSlug<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.project>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/checkout-key', params, keyArgs] as const
}

export function getProjectProjectSlugCheckoutKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugCheckoutKeyQueryKey>
  >({
    queryKey: getProjectProjectSlugCheckoutKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        ['checkout-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugCheckoutKeyQueryKey>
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
      ...getProjectProjectSlugCheckoutKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugCheckoutKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['checkout-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugCheckoutKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['checkout-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugCheckoutKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project>[0]) {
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
      const { data, error } = await client.project(params)['checkout-key'].post(body, options)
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
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
) {
  return ['project', '/project/{project-slug}/checkout-key/{fingerprint}', params, params2] as const
}

export function getProjectProjectSlugCheckoutKeyFingerprintQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugCheckoutKeyFingerprintQueryKey>
  >({
    queryKey: getProjectProjectSlugCheckoutKeyFingerprintQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        ['checkout-key'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugCheckoutKeyFingerprintQueryKey>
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
      ...getProjectProjectSlugCheckoutKeyFingerprintQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugCheckoutKeyFingerprint<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugCheckoutKeyFingerprintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['checkout-key']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugCheckoutKeyFingerprintQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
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
        .project(params)
        ['checkout-key'](params2)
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['checkout-key']>[0],
  options?: {
    mutation?: Omit<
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

export function getProjectProjectSlugEnvvarQueryKey(params: Parameters<typeof client.project>[0]) {
  return ['project', '/project/{project-slug}/envvar', params] as const
}

export function getProjectProjectSlugEnvvarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['envvar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugEnvvarQueryKey>
  >({
    queryKey: getProjectProjectSlugEnvvarQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .envvar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugEnvvarQueryKey>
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
      ...getProjectProjectSlugEnvvarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugEnvvar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['envvar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugEnvvarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['envvar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugEnvvarQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project>[0]) {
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
      const { data, error } = await client.project(params).envvar.post(body, options)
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
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
) {
  return ['project', '/project/{project-slug}/envvar/{name}', params, params2] as const
}

export function getProjectProjectSlugEnvvarNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugEnvvarNameQueryKey>
  >({
    queryKey: getProjectProjectSlugEnvvarNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .envvar(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugEnvvarNameQueryKey>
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
      ...getProjectProjectSlugEnvvarNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugEnvvarName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugEnvvarNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['envvar']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugEnvvarNameQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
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
      const { data, error } = await client.project(params).envvar(params2).delete(body, options)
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['envvar']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['job']>[0],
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
      const { data, error } = await client.project(params).job(params2).cancel.post(body, options)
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['job']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/pipeline', params, keyArgs] as const
}

export function getProjectProjectSlugPipelineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugPipelineQueryKey>
  >({
    queryKey: getProjectProjectSlugPipelineQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .pipeline.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugPipelineQueryKey>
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
      ...getProjectProjectSlugPipelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugPipeline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugPipelineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugPipelineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project>[0]) {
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
      const { data, error } = await client.project(params).pipeline.post(body, options)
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
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/pipeline/mine', params, keyArgs] as const
}

export function getProjectProjectSlugPipelineMineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugPipelineMineQueryKey>
  >({
    queryKey: getProjectProjectSlugPipelineMineQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .pipeline.mine.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugPipelineMineQueryKey>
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
      ...getProjectProjectSlugPipelineMineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugPipelineMine<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['pipeline']['mine']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugPipelineMineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['pipeline']['mine']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugPipelineMineQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectProjectSlugPipelinePipelineNumberQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
) {
  return ['project', '/project/{project-slug}/pipeline/{pipeline-number}', params, params2] as const
}

export function getProjectProjectSlugPipelinePipelineNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugPipelinePipelineNumberQueryKey>
  >({
    queryKey: getProjectProjectSlugPipelinePipelineNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .pipeline(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugPipelinePipelineNumberQueryKey>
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
      ...getProjectProjectSlugPipelinePipelineNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugPipelinePipelineNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>['pipeline']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugPipelinePipelineNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>['pipeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugPipelinePipelineNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectProjectSlugScheduleQueryKey(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{project-slug}/schedule', params, keyArgs] as const
}

export function getProjectProjectSlugScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProjectSlugScheduleQueryKey>
  >({
    queryKey: getProjectProjectSlugScheduleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)
        .schedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugScheduleQueryKey>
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
      ...getProjectProjectSlugScheduleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProjectSlugSchedule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.project>['schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProjectSlugScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.project>['schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectProjectSlugScheduleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.project>[0]) {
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
      const { data, error } = await client.project(params).schedule.post(body, options)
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
  params: Parameters<typeof client.project>[0],
  options?: {
    mutation?: Omit<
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

export function getScheduleScheduleIdQueryKey(params: Parameters<typeof client.schedule>[0]) {
  return ['schedule', '/schedule/{schedule-id}', params] as const
}

export function getScheduleScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: Parameters<ReturnType<typeof client.schedule>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleScheduleIdQueryKey>
  >({
    queryKey: getScheduleScheduleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schedule(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScheduleScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScheduleScheduleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScheduleScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScheduleScheduleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.schedule>[0]) {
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
      const { data, error } = await client.schedule(params).delete(body, options)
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
  params: Parameters<typeof client.schedule>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.schedule>[0]) {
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
      const { data, error } = await client.schedule(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    mutation?: Omit<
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

export function getUserIdQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{id}', params] as const
}

export function getUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdQueryKey>
  >({
    queryKey: getUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.workflow>[0],
  params2: Parameters<ReturnType<typeof client.workflow>['approve']>[0],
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
      const { data, error } = await client.workflow(params).approve(params2).post(body, options)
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
  params: Parameters<typeof client.workflow>[0],
  params2: Parameters<ReturnType<typeof client.workflow>['approve']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.workflow>[0]) {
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
      const { data, error } = await client.workflow(params).cancel.post(body, options)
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
  params: Parameters<typeof client.workflow>[0],
  options?: {
    mutation?: Omit<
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

export function getWorkflowIdJobQueryKey(params: Parameters<typeof client.workflow>[0]) {
  return ['workflow', '/workflow/{id}/job', params] as const
}

export function getWorkflowIdJobQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowIdJobQueryKey>
  >({
    queryKey: getWorkflowIdJobQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflow(params)
        .job.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.workflow>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowIdJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkflowIdJobQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflowIdJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflow>['job']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowIdJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflow>['job']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkflowIdJobQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.workflow>[0]) {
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
      const { data, error } = await client.workflow(params).rerun.post(body, options)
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
  params: Parameters<typeof client.workflow>[0],
  options?: {
    mutation?: Omit<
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

export function getOrgOrgIDOidcCustomClaimsQueryKey(params: Parameters<typeof client.org>[0]) {
  return ['org', '/org/{orgID}/oidc-custom-claims', params] as const
}

export function getOrgOrgIDOidcCustomClaimsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrgOrgIDOidcCustomClaimsQueryKey>
  >({
    queryKey: getOrgOrgIDOidcCustomClaimsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .org(params)
        ['oidc-custom-claims'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.org>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgOrgIDOidcCustomClaimsQueryKey>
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
      ...getOrgOrgIDOidcCustomClaimsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrgOrgIDOidcCustomClaims<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.org>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.org>['oidc-custom-claims']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrgOrgIDOidcCustomClaimsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.org>['oidc-custom-claims']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrgOrgIDOidcCustomClaimsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.org>[0]) {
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
      const { data, error } = await client.org(params)['oidc-custom-claims'].delete(body, options)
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
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.org>[0]) {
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
      const { data, error } = await client.org(params)['oidc-custom-claims'].patch(body, options)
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
  params: Parameters<typeof client.org>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
) {
  return ['org', '/org/{orgID}/project/{projectID}/oidc-custom-claims', params, params2] as const
}

export function getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryOptions<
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.org>['project']>['oidc-custom-claims']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey>
  >({
    queryKey: getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .org(params)
        .project(params2)
        ['oidc-custom-claims'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey>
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
      ...getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrgOrgIDProjectProjectIDOidcCustomClaims<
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOrgOrgIDProjectProjectIDOidcCustomClaimsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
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
        .org(params)
        .project(params2)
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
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
        .org(params)
        .project(params2)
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
  params: Parameters<typeof client.org>[0],
  params2: Parameters<ReturnType<typeof client.org>['project']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['owner', '/owner/{ownerID}/context/{context}/decision', params, params2, keyArgs] as const
}

export function getOwnerOwnerIDContextContextDecisionQueryOptions<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnerOwnerIDContextContextDecisionQueryKey>
  >({
    queryKey: getOwnerOwnerIDContextContextDecisionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owner(params)
        .context(params2)
        .decision.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionQueryKey>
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
      ...getOwnerOwnerIDContextContextDecisionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnerOwnerIDContextContextDecision<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOwnerOwnerIDContextContextDecisionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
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
        .owner(params)
        .context(params2)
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
) {
  return ['owner', '/owner/{ownerID}/context/{context}/decision/settings', params, params2] as const
}

export function getOwnerOwnerIDContextContextDecisionSettingsQueryOptions<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnerOwnerIDContextContextDecisionSettingsQueryKey>
  >({
    queryKey: getOwnerOwnerIDContextContextDecisionSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owner(params)
        .context(params2)
        .decision.settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionSettingsQueryKey>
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
      ...getOwnerOwnerIDContextContextDecisionSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnerOwnerIDContextContextDecisionSettings<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionSettingsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOwnerOwnerIDContextContextDecisionSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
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
        .owner(params)
        .context(params2)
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    mutation?: Omit<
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
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.owner>['context']>['decision']['settings']['patch']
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/decision/{decisionID}',
    params,
    params2,
    params3,
  ] as const
}

export function getOwnerOwnerIDContextContextDecisionDecisionIDQueryOptions<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey>
  >({
    queryKey: getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owner(params)
        .context(params2)
        .decision(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey>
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
      ...getOwnerOwnerIDContextContextDecisionDecisionIDQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnerOwnerIDContextContextDecisionDecisionID<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOwnerOwnerIDContextContextDecisionDecisionIDQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/decision/{decisionID}/policy-bundle',
    params,
    params2,
    params3,
  ] as const
}

export function getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryOptions<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.owner>['context']>['decision']
    >['policy-bundle']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey>
  >({
    queryKey: getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owner(params)
        .context(params2)
        .decision(params3)
        ['policy-bundle'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey>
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
      ...getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundle<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['decision']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOwnerOwnerIDContextContextDecisionDecisionIDPolicyBundleQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOwnerOwnerIDContextContextPolicyBundleQueryKey(
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
) {
  return ['owner', '/owner/{ownerID}/context/{context}/policy-bundle', params, params2] as const
}

export function getOwnerOwnerIDContextContextPolicyBundleQueryOptions<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundleQueryKey>
  >({
    queryKey: getOwnerOwnerIDContextContextPolicyBundleQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owner(params)
        .context(params2)
        ['policy-bundle'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundleQueryKey>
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
      ...getOwnerOwnerIDContextContextPolicyBundleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnerOwnerIDContextContextPolicyBundle<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundleQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOwnerOwnerIDContextContextPolicyBundleQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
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
        .owner(params)
        .context(params2)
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0],
) {
  return [
    'owner',
    '/owner/{ownerID}/context/{context}/policy-bundle/{policyName}',
    params,
    params2,
    params3,
  ] as const
}

export function getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryOptions<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey>
  >({
    queryKey: getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .owner(params)
        .context(params2)
        ['policy-bundle'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey>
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
      ...getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOwnerOwnerIDContextContextPolicyBundlePolicyName<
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
  params: Parameters<typeof client.owner>[0],
  params2: Parameters<ReturnType<typeof client.owner>['context']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.owner>['context']>['policy-bundle']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOwnerOwnerIDContextContextPolicyBundlePolicyNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContextQueryKey(options?: Parameters<typeof client.context.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['context', '/context', keyArgs] as const
}

export function getContextQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.context.get>>['error'], null>,
>(options?: Parameters<typeof client.context.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContextQueryKey>
  >({
    queryKey: getContextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.context.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContext<
  TData = Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.context.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContext<
  TData = Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.context.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.context.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getContextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.context.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.context.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.context.post>[0]
          options?: Parameters<typeof client.context.post>[1]
        },
        TOnMutateResult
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

export function getContextContextIdQueryKey(params: Parameters<typeof client.context>[0]) {
  return ['context', '/context/{context_id}', params] as const
}

export function getContextContextIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.context>[0],
  options?: Parameters<ReturnType<typeof client.context>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContextContextIdQueryKey>
  >({
    queryKey: getContextContextIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .context(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContextContextId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContextContextIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContextContextIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContextContextId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.context>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContextContextIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContextContextIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteContextContextIdMutationKey() {
  return ['context', '/context/{context_id}', 'DELETE'] as const
}

export function getDeleteContextContextIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.context>[0]) {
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
      const { data, error } = await client.context(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContextContextId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.context>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.context>[0],
  options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['context', '/context/{context_id}/environment-variable', params, keyArgs] as const
}

export function getContextContextIdEnvironmentVariableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContextContextIdEnvironmentVariableQueryKey>
  >({
    queryKey: getContextContextIdEnvironmentVariableQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .context(params)
        ['environment-variable'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.context>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContextContextIdEnvironmentVariableQueryKey>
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
      ...getContextContextIdEnvironmentVariableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContextContextIdEnvironmentVariable<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.context>['environment-variable']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContextContextIdEnvironmentVariableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['environment-variable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContextContextIdEnvironmentVariableQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['environment-variable']>[0],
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
        .context(params)
        ['environment-variable'](params2)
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
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['environment-variable']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['environment-variable']>[0],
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
        .context(params)
        ['environment-variable'](params2)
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
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['environment-variable']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.context>[0],
) {
  return ['context', '/context/{context_id}/restrictions', params] as const
}

export function getContextContextIdRestrictionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: Parameters<ReturnType<typeof client.context>['restrictions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContextContextIdRestrictionsQueryKey>
  >({
    queryKey: getContextContextIdRestrictionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .context(params)
        .restrictions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.context>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContextContextIdRestrictionsQueryKey>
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
      ...getContextContextIdRestrictionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContextContextIdRestrictions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.context>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.context>['restrictions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContextContextIdRestrictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.context>['restrictions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContextContextIdRestrictionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.context>[0]) {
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
      const { data, error } = await client.context(params).restrictions.post(body, options)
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
  params: Parameters<typeof client.context>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['restrictions']>[0],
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
        .context(params)
        .restrictions(params2)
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
  params: Parameters<typeof client.context>[0],
  params2: Parameters<ReturnType<typeof client.context>['restrictions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
) {
  return [
    'project',
    '/project/{provider}/{organization}/{project}/settings',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectProviderOrganizationProjectSettingsQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectProviderOrganizationProjectSettingsQueryKey>
  >({
    queryKey: getProjectProviderOrganizationProjectSettingsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)(params3)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProviderOrganizationProjectSettingsQueryKey>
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
      ...getProjectProviderOrganizationProjectSettingsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectProviderOrganizationProjectSettings<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['settings']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectProviderOrganizationProjectSettingsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getProjectProviderOrganizationProjectSettingsQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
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
        .project(params)(params2)(params3)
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/{org_id}/groups', params, keyArgs] as const
}

export function getOrganizationsOrgIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrgIdGroupsQueryKey>
  >({
    queryKey: getOrganizationsOrgIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrgIdGroupsQueryKey>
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
      ...getOrganizationsOrgIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrgIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrgIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.organizations>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrgIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.organizations>[0]) {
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
      const { data, error } = await client.organizations(params).groups.post(body, options)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
) {
  return ['organizations', '/organizations/{org_id}/groups/{group_id}', params, params2] as const
}

export function getOrganizationsOrgIdGroupsGroupIdQueryOptions<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrgIdGroupsGroupIdQueryKey>
  >({
    queryKey: getOrganizationsOrgIdGroupsGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrgIdGroupsGroupIdQueryKey>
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
      ...getOrganizationsOrgIdGroupsGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrgIdGroupsGroupId<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsOrgIdGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.organizations>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOrganizationsOrgIdGroupsGroupIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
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
        .organizations(params)
        .groups(params2)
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['groups']>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.organizations>[0]) {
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
        .organizations(params)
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
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']['post']>>,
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0],
) {
  return [
    'organizations',
    '/organizations/{org_id}/usage_export_job/{usage_export_job_id}',
    params,
    params2,
  ] as const
}

export function getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryOptions<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.organizations>['usage_export_job']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey>
  >({
    queryKey: getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .organizations(params)
        .usage_export_job(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey>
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
      ...getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOrganizationsOrgIdUsageExportJobUsageExportJobId<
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
  params: Parameters<typeof client.organizations>[0],
  params2: Parameters<ReturnType<typeof client.organizations>['usage_export_job']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getOrganizationsOrgIdUsageExportJobUsageExportJobIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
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
        .project(params)(params2)(params3)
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{project_id}/pipeline-definitions', params] as const
}

export function getProjectsProjectIdPipelineDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdPipelineDefinitionsQueryKey>
  >({
    queryKey: getProjectsProjectIdPipelineDefinitionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['pipeline-definitions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdPipelineDefinitionsQueryKey>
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
      ...getProjectsProjectIdPipelineDefinitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdPipelineDefinitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdPipelineDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdPipelineDefinitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.projects>[0]) {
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
        .projects(params)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryOptions<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey>
  >({
    queryKey: getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['pipeline-definitions'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey>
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
      ...getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdPipelineDefinitionsPipelineDefinitionId<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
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
        .projects(params)
        ['pipeline-definitions'](params2)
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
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
        .projects(params)
        ['pipeline-definitions'](params2)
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
) {
  return [
    'projects',
    '/projects/{project_id}/pipeline-definitions/{pipeline_definition_id}/triggers',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryOptions<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['pipeline-definitions']>['triggers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey>
  >({
    queryKey: getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['pipeline-definitions'](params2)
        .triggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<
          typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey
        >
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
      ...getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggers<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<
          typeof getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryKey
        >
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
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdPipelineDefinitionsPipelineDefinitionIdTriggersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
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
        .projects(params)
        ['pipeline-definitions'](params2)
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['pipeline-definitions']>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
) {
  return ['projects', '/projects/{project_id}/triggers/{trigger_id}', params, params2] as const
}

export function getProjectsProjectIdTriggersTriggerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTriggersTriggerIdQueryKey>
  >({
    queryKey: getProjectsProjectIdTriggersTriggerIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .triggers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTriggersTriggerIdQueryKey>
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
      ...getProjectsProjectIdTriggersTriggerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTriggersTriggerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTriggersTriggerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTriggersTriggerIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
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
      const { data, error } = await client.projects(params).triggers(params2).delete(body, options)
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['triggers']>['delete']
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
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
      const { data, error } = await client.projects(params).triggers(params2).patch(body, options)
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
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['triggers']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['triggers']>['patch']>>,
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
>(params: Parameters<typeof client.projects>[0]) {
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
      const { data, error } = await client.projects(params).rollback.post(body, options)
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
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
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

export function getDeployEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploy.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.environments.get>>['error'], null>,
>(options: Parameters<typeof client.deploy.environments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deploy.environments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeployEnvironmentsQueryKey>
  >({
    queryKey: getDeployEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploy.environments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.deploy.environments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deploy.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDeployEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeployEnvironments<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploy.environments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.environments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.deploy.environments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deploy.environments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDeployEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeployEnvironmentsEnvironmentIdQueryKey(
  params: Parameters<typeof client.deploy.environments>[0],
) {
  return ['deploy', '/deploy/environments/{environment_id}', params] as const
}

export function getDeployEnvironmentsEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.environments>[0],
  options?: Parameters<ReturnType<typeof client.deploy.environments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeployEnvironmentsEnvironmentIdQueryKey>
  >({
    queryKey: getDeployEnvironmentsEnvironmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploy
        .environments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.deploy.environments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployEnvironmentsEnvironmentIdQueryKey>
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
      ...getDeployEnvironmentsEnvironmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeployEnvironmentsEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.environments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy.environments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployEnvironmentsEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy.environments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeployEnvironmentsEnvironmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getDeployComponentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploy.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.components.get>>['error'], null>,
>(options: Parameters<typeof client.deploy.components.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeployComponentsQueryKey>
  >({
    queryKey: getDeployComponentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploy.components.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeployComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deploy.components.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDeployComponentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeployComponents<
  TData = Extract<
    Awaited<ReturnType<typeof client.deploy.components.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deploy.components.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deploy.components.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeployComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.deploy.components.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDeployComponentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeployComponentsComponentIdQueryKey(
  params: Parameters<typeof client.deploy.components>[0],
) {
  return ['deploy', '/deploy/components/{component_id}', params] as const
}

export function getDeployComponentsComponentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: Parameters<ReturnType<typeof client.deploy.components>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeployComponentsComponentIdQueryKey>
  >({
    queryKey: getDeployComponentsComponentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploy
        .components(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployComponentsComponentIdQueryKey>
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
      ...getDeployComponentsComponentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeployComponentsComponentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy.components>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployComponentsComponentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy.components>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeployComponentsComponentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeployComponentsComponentIdVersionsQueryKey(
  params: Parameters<typeof client.deploy.components>[0],
  options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploy', '/deploy/components/{component_id}/versions', params, keyArgs] as const
}

export function getDeployComponentsComponentIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeployComponentsComponentIdVersionsQueryKey>
  >({
    queryKey: getDeployComponentsComponentIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deploy
        .components(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployComponentsComponentIdVersionsQueryKey>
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
      ...getDeployComponentsComponentIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeployComponentsComponentIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploy.components>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deploy.components>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeployComponentsComponentIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deploy.components>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeployComponentsComponentIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWebhookQueryKey(options: Parameters<typeof client.webhook.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['webhook', '/webhook', keyArgs] as const
}

export function getWebhookQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(options: Parameters<typeof client.webhook.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookQueryKey>
  >({
    queryKey: getWebhookQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.webhook.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useWebhook<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getWebhookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhook<
  TData = Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webhook.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.webhook.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webhook.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getWebhookQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.webhook.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.webhook.post>[0]
          options?: Parameters<typeof client.webhook.post>[1]
        },
        TOnMutateResult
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

export function getWebhookWebhookIdQueryKey(params: Parameters<typeof client.webhook>[0]) {
  return ['webhook', '/webhook/{webhook_id}', params] as const
}

export function getWebhookWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: Parameters<ReturnType<typeof client.webhook>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWebhookWebhookIdQueryKey>
  >({
    queryKey: getWebhookWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .webhook(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWebhookWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWebhookWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWebhookWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.webhook>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWebhookWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.webhook>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWebhookWebhookIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutWebhookWebhookIdMutationKey() {
  return ['webhook', '/webhook/{webhook_id}', 'PUT'] as const
}

export function getPutWebhookWebhookIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.webhook>[0]) {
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
      const { data, error } = await client.webhook(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.webhook>[0]) {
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
      const { data, error } = await client.webhook(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteWebhookWebhookId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.webhook>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.webhook>[0],
  options?: {
    mutation?: Omit<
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

export function getOtelExportersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.get>>['error'], null>,
>(options: Parameters<typeof client.otel.exporters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOtelExportersQueryKey>
  >({
    queryKey: getOtelExportersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.otel.exporters.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOtelExporters<
  TData = Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOtelExportersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.otel.exporters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getOtelExportersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOtelExporters<
  TData = Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.otel.exporters.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.otel.exporters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOtelExportersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.otel.exporters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getOtelExportersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.otel.exporters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.otel.exporters.post>[0]
          options?: Parameters<typeof client.otel.exporters.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.otel.exporters>[0]) {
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
      const { data, error } = await client.otel.exporters(params).delete(body, options)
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
  params: Parameters<typeof client.otel.exporters>[0],
  options?: {
    mutation?: Omit<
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

export function getPipelinePipelineIdValuesQueryKey(params: Parameters<typeof client.pipeline>[0]) {
  return ['pipeline', '/pipeline/{pipeline_id}/values', params] as const
}

export function getPipelinePipelineIdValuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: Parameters<ReturnType<typeof client.pipeline>['values']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPipelinePipelineIdValuesQueryKey>
  >({
    queryKey: getPipelinePipelineIdValuesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .pipeline(params)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdValuesQueryKey>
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
      ...getPipelinePipelineIdValuesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePipelinePipelineIdValues<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pipeline>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pipeline>['values']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPipelinePipelineIdValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pipeline>['values']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPipelinePipelineIdValuesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getWorkflowIdQueryKey(params: Parameters<typeof client.workflow>[0]) {
  return ['workflow', '/workflow/{id}', params] as const
}

export function getWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: Parameters<ReturnType<typeof client.workflow>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowIdQueryKey>
  >({
    queryKey: getWorkflowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflow(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflow>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getWorkflowIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflow>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflow>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflow>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getWorkflowIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsJobIdQueryKey(params: Parameters<typeof client.jobs>[0]) {
  return ['jobs', '/jobs/{job_id}', params] as const
}

export function getJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: Parameters<ReturnType<typeof client.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsJobIdQueryKey>
  >({
    queryKey: getJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.jobs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
